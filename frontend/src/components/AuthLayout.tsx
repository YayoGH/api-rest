import type { ReactNode } from 'react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <main className="auth-shell">
      <section className="auth-panel auth-panel--hero">
        <p className="eyebrow">TaskManager Web</p>
        <span className="hero-chip">React + Vite + JWT</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </section>
      <section className="auth-panel auth-panel--form">{children}</section>
    </main>
  );
}
