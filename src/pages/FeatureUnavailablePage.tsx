import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/components/PublicLayout';
import { SEO } from '@/components/SEO';

export default function FeatureUnavailablePage() {
  return (
    <PublicLayout>
      <SEO title="Feature unavailable | Smart AI OMR Analysis" description="This feature is no longer available in the app." noindex />
      <section className="container max-w-xl py-20 text-center space-y-5">
        <h1 className="text-3xl font-bold">This feature is no longer available</h1>
        <p className="text-muted-foreground">Your existing records and purchases have not been deleted. You can still create OMR sheets, practice, and review your results.</p>
        <Button asChild variant="outline"><Link to="/"><ArrowLeft aria-hidden="true" /> Back to home</Link></Button>
      </section>
    </PublicLayout>
  );
}