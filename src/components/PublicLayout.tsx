import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { trackEvent } from '@/lib/site';
import logoAsset from '@/assets/smart-ai-omr-logo.png.asset.json';

export const guideLinks = [
  {
    to: '/free-neet-omr-sheet-pdf',
    label: 'Free NEET OMR sheet PDF',
    description: 'Print a 180-question practice sheet and learn how to use it under timed mock-test conditions.',
  },
  {
    to: '/how-to-check-neet-omr-sheet',
    label: 'How to check a NEET OMR sheet',
    description: 'Follow a complete checking method with a worked score example and a post-test review worksheet.',
  },
  {
    to: '/neet-omr-mistakes',
    label: 'NEET OMR mistakes checklist',
    description: 'Catch shifted rows, double marking and answer-key errors with an interactive pre-submission checklist.',
  },
  {
    to: '/neet-negative-marking-calculator',
    label: 'Negative marking calculator',
    description: 'Calculate net marks and accuracy, then learn from detailed +4/−1 examples and attempt comparisons.',
  },
];

export function StartPracticeLink({ children = 'Start OMR Practice', size = 'lg' as const, variant = 'default' as const }: { children?: React.ReactNode; size?: 'sm' | 'lg' | 'default'; variant?: 'default' | 'outline' }) {
  return (
    <Button asChild size={size} variant={variant}>
      <Link to="/auth" onClick={() => trackEvent('start_omr_practice_click')}>{children}</Link>
    </Button>
  );
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <header className="premium-header sticky top-0 z-40 border-b border-border">
        <div className="container flex items-center justify-between h-16 gap-3">
          <Link to="/" className="flex items-center" aria-label="Smart AI OMR Analysis home">
            <img src={logoAsset.url} alt="Smart AI OMR Analysis logo for the online NEET and JEE OMR sheet checker" width={94} height={48} className="h-12 w-auto object-contain rounded-md bg-card" />
          </Link>
          <nav aria-label="Guides" className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
            <Link to="/free-neet-omr-sheet-pdf" className="hover:text-foreground">OMR sheet PDF</Link>
            <Link to="/how-to-check-neet-omr-sheet" className="hover:text-foreground">Checking guide</Link>
            <Link to="/neet-omr-mistakes" className="hover:text-foreground">Mistakes checklist</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm"><Link to="/auth">Sign in</Link></Button>
            <StartPracticeLink size="sm">Start practice</StartPracticeLink>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="premium-footer border-t">
        <div className="container py-10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-semibold mb-2">Smart AI OMR Analysis</div>
            <p className="brand-credit mb-3">POWERED BY SAINI TECHLABS</p>
            <p className="text-muted-foreground">Analyze. Evaluate. Improve. An online OMR checker for NEET practice tests.</p>
          </div>
          <nav aria-label="Footer guides">
            <div className="font-semibold mb-2">Guides</div>
            <ul className="space-y-2 text-muted-foreground">
              {guideLinks.map((g) => <li key={g.to}><Link to={g.to} className="hover:text-foreground">{g.label}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Footer app links">
            <div className="font-semibold mb-2">App</div>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link to="/auth" className="hover:text-foreground">Sign up or sign in</Link></li>
              <li><Link to="/leaderboard" className="hover:text-foreground">Previous exam leaderboard</Link></li>
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-foreground">Privacy policy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground">Terms of use</Link></li>
            </ul>
          </nav>
        </div>
        <div className="container pb-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Smart AI OMR Analysis. Independent practice tool, not affiliated with NTA.
        </div>
      </footer>
    </div>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <article className="container max-w-3xl py-12 md:py-16 space-y-5 leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:pt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:pt-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-1.5 [&_a:not([data-slot='button'])]:text-primary [&_a:not([data-slot='button'])]:underline [&_a:not([data-slot='button'])]:underline-offset-2">
      {children}
    </article>
  );
}

export function QuickAnswer({ children, updated = '13 December 2026' }: { children: React.ReactNode; updated?: string }) {
  return (
    <section aria-label="Quick answer" className="not-prose my-6 rounded-lg border border-primary/30 bg-primary/5 p-4">
      <p className="text-sm font-semibold text-primary">Quick answer</p>
      <div className="mt-1 text-base text-foreground">{children}</div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <StartPracticeLink size="sm">Check my OMR sheet free</StartPracticeLink>
        <span className="text-xs text-muted-foreground">Last updated: <time>{updated}</time></span>
      </div>
    </section>
  );
}
