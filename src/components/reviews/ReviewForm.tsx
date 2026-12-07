import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

/** One review per student: shown after every test, prefilled when they already reviewed. */
export function ReviewForm() {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [existingId, setExistingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    supabase.from('app_reviews').select('id,rating,comment').eq('user_id', user.id).maybeSingle().then(({ data }) => {
      if (data) { setExistingId(data.id); setRating(data.rating); setComment(data.comment); }
    });
  }, [user]);

  if (!user) return null;

  const save = async () => {
    const text = comment.trim();
    if (rating < 1) return toast.error('Choose a star rating');
    if (text.length < 5 || text.length > 500) return toast.error('Write 5 to 500 characters');
    setSaving(true);
    const { data, error } = existingId
      ? await supabase.from('app_reviews').update({ rating, comment: text }).eq('id', existingId).select('id').single()
      : await supabase.from('app_reviews').insert({ user_id: user.id, rating, comment: text, display_name: 'Student' }).select('id').single();
    setSaving(false);
    if (error) return toast.error('Could not save your review');
    setExistingId(data.id);
    toast.success(existingId ? 'Review updated' : 'Thanks for your review!');
  };

  return (
    <Card className="p-5 space-y-3">
      <h2 className="text-lg font-semibold">{existingId ? 'Update your review' : 'Rate Smart AI OMR Analysis'}</h2>
      <div className="flex gap-1" role="radiogroup" aria-label="Star rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`}
            onClick={() => setRating(n)} className="p-1 min-h-11 min-w-11 flex items-center justify-center">
            <Star className={`w-7 h-7 ${n <= rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
          </button>
        ))}
      </div>
      <Textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500} rows={3}
        placeholder="How did the OMR checker help your preparation?" aria-label="Your review" />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{comment.trim().length}/500</span>
        <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : existingId ? 'Update review' : 'Submit review'}</Button>
      </div>
    </Card>
  );
}
