import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type NavigateFn = (to: string) => void;

const RouterContext = createContext<{ path: string; navigate: NavigateFn } | null>(null);

function currentPath(): string {
  const hash = window.location.hash.replace(/^#/, '');
  return hash || '/';
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onChange = () => setPath(currentPath());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate: NavigateFn = (to) => {
    if (to === currentPath()) return;
    window.location.hash = to;
    window.scrollTo({ top: 0 });
  };

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within RouterProvider');
  return ctx;
}

export function parseProductPath(path: string): string | null {
  const m = path.match(/^\/produto\/(.+)$/);
  return m ? m[1] : null;
}
