import React from 'react';

const ServicesPage = () => {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 py-12 text-[var(--foreground)]">
      <div className="mx-auto w-full max-w-6xl space-y-10 rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-2xl shadow-slate-950/10">
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <p className="inline-flex rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-400/20">
              Services
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
              Design, build, and grow with modern digital services.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              We help brands launch products and websites that feel premium, perform well, and connect with users effortlessly.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <button className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--button-foreground)] transition hover:opacity-90">
                Get a quote
              </button>
              <button className="rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-slate-500 hover:bg-[var(--surface)]">
                View portfolio
              </button>
            </div>
          </div>
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-8 shadow-xl shadow-slate-950/10">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">Strategy first</p>
              <h2 className="text-2xl font-semibold text-[var(--foreground)]">Solutions for every stage.</h2>
              <p className="text-[var(--muted)] leading-7">
                From product discovery to launch, our services are built to support your growth with clarity and speed.
              </p>
            </div>
            <div className="mt-6 grid gap-4">
              {[
                { label: 'Design Systems', value: 'UI Kits, motion, and visual direction' },
                { label: 'Product Strategy', value: 'Roadmaps, audits, and experience planning' },
                { label: 'Development', value: 'Fast, responsive, maintainable frontends' },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl bg-[var(--surface-strong)] p-4 text-[var(--foreground)]">
                  <p className="text-sm text-[var(--muted)]">{item.label}</p>
                  <p className="mt-3 text-base font-semibold text-[var(--foreground)]">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: 'UX & UI Design',
              description: 'Craft intuitive interfaces and polished visual systems that strengthen your brand.',
            },
            {
              title: 'Web Development',
              description: 'Build sleek, fast, responsive websites using modern tools and best practices.',
            },
            {
              title: 'Optimization',
              description: 'Improve performance, accessibility, and conversion with a data-driven approach.',
            },
          ].map((service) => (
            <div key={service.title} className="space-y-4 rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-lg shadow-slate-950/10 backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-[var(--foreground)]">{service.title}</h3>
              <p className="text-sm leading-6 text-[var(--muted)]">{service.description}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
};

export default ServicesPage;
