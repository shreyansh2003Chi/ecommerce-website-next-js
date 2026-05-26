import React from 'react';

const Page = () => {
    return (
        <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] px-6 py-12">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-2xl shadow-slate-950/10">
                <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div className="space-y-5">
                        <p className="inline-flex rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-400/20">
                            About the team
                        </p>
                        <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
                            We make beautiful digital experiences that feel effortless.
                        </h1>
                        <p className="max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
                            Our mission is to build modern products with clear design, strong performance, and a human-first approach. Every interface is crafted to engage visitors and make every interaction feel intuitive.
                        </p>
                        <div className="flex flex-col gap-4 sm:flex-row">
                            <button className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--button-foreground)] transition hover:opacity-90">
                                Contact Us
                            </button>
                            <button className="rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-slate-500 hover:bg-[var(--surface)]">
                                Our Services
                            </button>
                        </div>
                    </div>
                    <div className="space-y-4 rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-xl shadow-slate-950/10">
                        <div className="rounded-3xl bg-[var(--surface)] p-5">
                            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">Our values</p>
                            <h2 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">Driven by clarity and speed</h2>
                            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                                We focus on meaningful experiences, fast delivery, and polished design in every project.
                            </p>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {[
                                { label: 'User-centered', value: 'Yes' },
                                { label: 'Responsive design', value: 'Always' },
                                { label: 'Performance', value: 'Priority' },
                                { label: 'Support', value: 'Ongoing' },
                            ].map((item) => (
                                <div key={item.label} className="rounded-3xl bg-[var(--surface)] p-4 text-[var(--foreground)]">
                                    <p className="text-sm text-[var(--muted)]">{item.label}</p>
                                    <p className="mt-3 text-xl font-semibold text-[var(--foreground)]">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="grid gap-6 lg:grid-cols-3">
                    {[
                        {
                            title: 'Our Story',
                            text: 'Started with a small group of designers and developers who wanted to create smarter web solutions.',
                        },
                        {
                            title: 'What we do',
                            text: 'We design modern landing pages, product showcases, and user interfaces that convert.',
                        },
                        {
                            title: 'Why choose us',
                            text: 'We blend modern visuals with reliable execution so your digital product feels premium from the first click.',
                        },
                    ].map((item) => (
                        <div key={item.title} className="space-y-3 rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-lg shadow-slate-950/10 backdrop-blur-xl">
                            <h3 className="text-xl font-semibold text-[var(--foreground)]">{item.title}</h3>
                            <p className="text-sm leading-6 text-[var(--muted)]">{item.text}</p>
                        </div>
                    ))}
                </section>
            </div>
        </main>
    );
};

export default Page;
