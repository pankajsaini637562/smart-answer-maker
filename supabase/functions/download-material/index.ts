import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Missing auth' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const admin = createClient(supabaseUrl, serviceKey);

    const { data: userRes } = await userClient.auth.getUser();
    const user = userRes?.user;
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { material_id } = await req.json();
    if (!material_id) {
      return new Response(JSON.stringify({ error: 'material_id required' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: material, error: mErr } = await admin
      .from('materials').select('*').eq('id', material_id).maybeSingle();
    if (mErr || !material) {
      return new Response(JSON.stringify({ error: 'Material not found' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check admin via role table (not by email address)
    const { data: roleRow } = await admin
      .from('user_roles').select('id').eq('user_id', user.id).eq('role', 'admin').maybeSingle();
    const isAdmin = !!roleRow;

    // Draft materials are visible only to administrators, including downloads.
    if (!material.is_published && !isAdmin) {
      return new Response(JSON.stringify({ error: 'Material not found' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    let allowed = material.is_free || isAdmin;

    if (!allowed) {
      const { data: purchase } = await admin.from('purchases')
        .select('id').eq('user_id', user.id).eq('material_id', material_id).eq('status', 'approved').maybeSingle();
      allowed = !!purchase;
    }

    if (!allowed) {
      return new Response(JSON.stringify({ error: 'Access denied' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: file, error: sErr } = await admin.storage
      .from('study-materials')
      .download(material.file_path);
    if (sErr || !file) {
      return new Response(JSON.stringify({ error: 'Download failed' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Auto-record free access
    if (material.is_free && !isAdmin) {
      const { data: existing } = await admin.from('purchases')
        .select('id').eq('user_id', user.id).eq('material_id', material_id).maybeSingle();
      if (!existing) {
        await admin.from('purchases').insert({
          user_id: user.id, material_id, amount_inr: 0, final_amount_inr: 0,
          status: 'free',
        } as any);
      }
    }

    // Stream the file directly so no reusable link outlives the access check.
    return new Response(file, {
      headers: { ...corsHeaders, 'Content-Type': file.type || 'application/pdf', 'Cache-Control': 'no-store' },
    });
  } catch (_e) {
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
