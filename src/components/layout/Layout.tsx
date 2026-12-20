import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';
import { LanguageDock } from './LanguageDock';

export interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink)]">
      <Header />
      <main className="min-h-[calc(100svh-88px)] flex-1">{children}</main>
      <Footer />
      <LanguageDock />
    </div>
  );
}
