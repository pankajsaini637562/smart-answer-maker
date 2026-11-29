import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, BarChart3, FileText, Trophy, Home, User, Crown, BookOpen, Shield, GraduationCap, PenSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/ThemeProvider';
import { cn } from '@/lib/utils';
import { useIsAdmin } from '@/hooks/useIsAdmin';
import { useIsInstructor } from '@/hooks/useIsInstructor';
import logoAsset from '@/assets/smart-ai-omr-logo.png.asset.json';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/courses', label: 'Courses', icon: GraduationCap },
  { to: '/materials', label: 'Materials', icon: BookOpen },
  { to: '/sheets', label: 'Sheets', icon: FileText },
  { to: '/history', label: 'History', icon: Trophy },
  { to: '/leaderboard', label: 'Leaderboard', icon: Crown },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
];

export function AppHeader() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const { isAdmin } = useIsAdmin();
  const { isInstructor } = useIsInstructor();
  let items = navItems;
  if (isInstructor) items = [...items, { to: '/instructor', label: 'Teach', icon: PenSquare }];
  if (isAdmin) items = [...items, { to: '/admin', label: 'Admin', icon: Shield }];

  return (
    <header className="border-b bg-card sticky top-0 z-50">
      <div className="container py-3">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center shrink-0" aria-label="Smart AI OMR home">
            <img src={logoAsset.url} alt="Smart AI OMR Analysis logo for online OMR tests and results" width={79} height={40} className="h-10 w-auto object-contain rounded-md bg-card" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 bg-muted/60 rounded-xl p-1">
            {items.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <item.icon className="w-4 h-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme" className="w-11 h-11 rounded-xl">
              {theme === 'dark' ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
            </Button>
            <Button asChild variant={location.pathname === '/profile' ? 'default' : 'ghost'} size="icon" className="w-11 h-11 rounded-xl">
              <Link to="/profile" aria-label="Profile"><User className="w-4 h-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>

        <nav aria-label="Mobile navigation" className="flex lg:hidden items-stretch gap-1 overflow-x-auto mt-3 pb-1">
          {items.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 min-w-[68px] min-h-11 px-2 py-1.5 rounded-lg text-[11px] font-medium shrink-0',
                  isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="w-4 h-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
