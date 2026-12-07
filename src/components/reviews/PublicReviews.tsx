import { useQuery } from '@tanstack/react-query';
import { Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';

export function PublicReviews() {
  const { data = [], isLoading } = useQuery({
    queryKey: ['public-reviews'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_public_reviews', { _limit: 6 });
      if (error) throw error;
      return data ?? [];
    },
  });
  if (isLoading || data.length === 0) return null;
  return (
    <section id="reviews" className="container py-16 border-t" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="text-3xl font-bold text-center mb-8">What students say about Smart AI OMR Analysis</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {data.map((r) => (
          <Card key={r.id} className="p-5">
            <article>
              <div className="flex gap-0.5 mb-2" aria-label={`${r.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className={`w-4 h-4 ${n <= r.rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />)}
              </div>
              <p className="text-sm mb-3">“{r.comment}”</p>
              <p className="text-xs text-muted-foreground">{r.display_name} · {new Date(r.created_at).toLocaleDateString()}</p>
            </article>
          </Card>
        ))}
      </div>
    </section>
  );
}
