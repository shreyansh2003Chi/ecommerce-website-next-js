import React from 'react';
import Link from 'next/link';

const Page = () => {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-400/20">
              New arrival • modern UI experience
            </span>
            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
                Build stunning interfaces, launch faster, and impress every visitor.
              </h1>
              <p className="max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
                A polished homepage designed for modern businesses and creative brands. Discover sections, features, and a fast path to explore what matters most.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/about" className="inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--button-foreground)] transition hover:opacity-90">
                Learn More
              </Link>
              <a href="#features" className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-slate-400 hover:bg-[var(--surface)]">
                View Features
              </a>
            </div>
          </div>

          <div className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_40px_120px_-50px_rgba(14,165,233,0.15)]">
            <div className="space-y-4 rounded-3xl border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-xl shadow-slate-950/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-cyan-300">Smart Dashboard</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Performance in one place</h2>
                </div>
                <div className="rounded-2xl bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-200">
                  4.9/5
                </div>
              </div>
              <p className="text-sm leading-6 text-slate-400">
                Track growth, customer behavior, and product trends with confidence. Everything is organized for fast decision-making.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-[var(--surface-strong)] p-4">
                  <p className="text-sm text-[var(--muted)]">Monthly visitors</p>
                  <p className="mt-3 text-2xl font-semibold text-[var(--foreground)]">28.4k</p>
                </div>
                <div className="rounded-3xl bg-[var(--surface-strong)] p-4">
                  <p className="text-sm text-[var(--muted)]">Conversion rate</p>
                  <p className="mt-3 text-2xl font-semibold text-[var(--foreground)]">12.7%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section id="features" className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: 'Fast Setup',
              description: 'Launch your site quickly with reusable layouts, clean structure, and responsive styling.',
            },
            {
              title: 'Modern Design',
              description: 'A sleek homepage look with bold typography, glassmorphism accents, and polished card surfaces.',
            },
            {
              title: 'Mobile Ready',
              description: 'Optimized for every screen size with smooth spacing and accessible interactions.',
            },
          ].map((feature) => (
            <div key={feature.title} className="space-y-3 rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-lg shadow-slate-950/10 backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-[var(--foreground)]">{feature.title}</h3>
              <p className="text-sm leading-6 text-[var(--muted)]">{feature.description}</p>
            </div>
          ))}
        </section>

        <section className="rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-8 shadow-2xl shadow-slate-950/10">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-400/80">Designed for growth</p>
              <h2 className="text-3xl font-semibold text-[var(--foreground)] sm:text-4xl">Create a memorable brand moment.</h2>
              <p className="max-w-xl text-base leading-7 text-[var(--muted)]">
                Blend expressive visuals with intuitive navigation to keep users engaged and make every page feel premium.
              </p>
            </div>
            <div className="space-y-3 rounded-3xl bg-[var(--surface-strong)] p-6 text-[var(--foreground)]">
              <div className="flex items-center justify-between rounded-3xl bg-[var(--surface)] p-4">
                <span className="text-sm text-[var(--muted)]">Launch time</span>
                <strong className="text-lg text-[var(--foreground)]">2 weeks</strong>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-[var(--surface)] p-4">
                <span className="text-sm text-[var(--muted)]">Support</span>
                <strong className="text-lg text-[var(--foreground)]">24/7</strong>
              </div>
              <div className="flex items-center justify-between rounded-3xl bg-[var(--surface)] p-4">
                <span className="text-sm text-[var(--muted)]">Custom sections</span>
                <strong className="text-lg text-[var(--foreground)]">Yes</strong>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
};

export default Page;
