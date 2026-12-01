import { useEffect, useState } from 'react';
import { Share2, Copy, Check, Gift, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { AppHeader } from '@/components/AppHeader';
import { SEO } from '@/components/SEO';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { buildInviteLink } from '@/lib/referral';
import { toast } from 'sonner';

export default function ReferPage() {
  const { user } = useAuth();
  const [code, setCode] = useState('');
  const [referrals, setReferrals] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase.from('profiles').select('referral_code').eq('id', user.id).maybeSingle();
      setCode((data as any)?.referral_code || '');
      const { count } = await supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('referred_by', user.id);
      setReferrals(count || 0);
    })();
  }, [user]);

  const link = code ? buildInviteLink(code) : '';

  const copy = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    toast.success('Invite link copied!');
    setTimeout(() => setCopied(false), 1500);
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Smart AI OMR Analysis',
          text: 'Practise OMR sheets and check your NEET & JEE scores with me on Smart AI OMR Analysis.',
          url: link,
        });
      } catch {}
    } else copy();
  };

  return (
    <div className="min-h-dvh bg-background">
      <SEO title="Invite friends | Smart AI OMR Analysis" description="Invite friends to practise OMR sheets and check NEET & JEE scores together." noindex />
      <AppHeader />
      <main className="container py-6 space-y-5 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold font-display gradient-text">Invite friends</h1>
          <p className="text-sm text-muted-foreground">Share your invite link and practise together.</p>
        </div>

        <Card className="modern-card overflow-hidden">
          <div className="p-6 text-center space-y-3 bg-primary/10">
            <Gift className="w-10 h-10 mx-auto text-primary" />
            <h2 className="text-xl font-bold font-display">Your invite link</h2>
            <div className="flex items-center gap-2 max-w-md mx-auto">
              <Input readOnly value={link} className="rounded-xl h-11 text-sm" />
              <Button onClick={copy} variant="outline" size="icon" aria-label="Copy invite link" className="rounded-xl h-11 w-11 shrink-0">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">Your code: <span className="font-mono font-bold text-primary">{code}</span></p>
            <Button onClick={share} className="rounded-xl h-11 gap-2 mt-2"><Share2 className="w-4 h-4" /> Share invite</Button>
          </div>
        </Card>

        <Card className="modern-card"><CardContent className="p-4 text-center">
          <Users className="w-5 h-5 mx-auto text-primary mb-1" />
          <p className="text-2xl font-bold font-mono">{referrals}</p>
          <p className="text-xs text-muted-foreground">Friends joined</p>
        </CardContent></Card>

        <Card className="modern-card"><CardContent className="p-4 space-y-2">
          <h3 className="font-semibold font-display">How it works</h3>
          <ol className="text-sm text-muted-foreground space-y-1.5 list-decimal list-inside">
            <li>Share your invite link with friends.</li>
            <li>They open it and sign up with your code attached.</li>
            <li>You both keep practising OMR sheets and reviewing results.</li>
          </ol>
        </CardContent></Card>
      </main>
    </div>
  );
}
