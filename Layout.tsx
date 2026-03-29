import { ReactNode } from 'react';
import { Dreamscape } from '../canvas/Dreamscape';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center p-4 md:p-8">
      <Dreamscape />
      
      {/* Foreground Content Layer */}
      <main className="relative z-10 w-full flex flex-col items-center justify-center min-h-full">
        {children}
      </main>
    </div>
  );
}
