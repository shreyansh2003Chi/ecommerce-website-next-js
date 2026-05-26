import React from 'react';

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 py-12 text-[var(--foreground)]">
      <div className="mx-auto w-full max-w-6xl space-y-10 rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-2xl shadow-slate-950/10">
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-4">
            <p className="inline-flex rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-400/20">
              Contact Us
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
              Let’s start the conversation.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              Have a question, a proposal, or want to work together? Send a message and we’ll respond quickly with a tailored solution.
            </p>
          </div>
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-xl shadow-slate-950/10">
            <div className="space-y-3">
              <p className="text-sm text-cyan-300">Office</p>
              <p className="text-lg font-semibold text-[var(--foreground)]">123 Modern Ave, Suite 42</p>
              <p className="text-[var(--muted)]">Open Monday to Friday, 9am to 6pm.</p>
              <div className="mt-6 space-y-3 rounded-3xl bg-[var(--surface)] p-4 text-[var(--foreground)]">
                <div className="flex items-center justify-between text-sm text-[var(--muted)]">
                  <span>Email</span>
                  <strong className="text-[var(--foreground)]">hello@brandstudio.com</strong>
                </div>
                <div className="flex items-center justify-between text-sm text-[var(--muted)]">
                  <span>Phone</span>
                  <strong className="text-[var(--foreground)]">+91 98765 43210</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <form className="rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-8 shadow-xl shadow-slate-950/10">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[var(--muted)]">Full Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-3 w-full rounded-3xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--muted)]">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-3 w-full rounded-3xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--muted)]">Message</label>
                <textarea
                  rows={6}
                  placeholder="Tell us about your project or question"
                  className="mt-3 w-full rounded-3xl border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-cyan-400"
                />
              </div>
              <button className="inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--button-foreground)] transition hover:opacity-90">
                Send Message
              </button>
            </div>
          </form>

          <div className="space-y-6 rounded-[28px] border border-[var(--border)] bg-[var(--surface-strong)] p-8 shadow-xl shadow-slate-950/10">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-[var(--foreground)]">Need support?</h2>
              <p className="text-[var(--muted)] leading-7">
                Our team is ready to help with design, development, and product strategy. Reach out for a fast response and custom guidance.
              </p>
            </div>
            <div className="space-y-4 rounded-3xl bg-[var(--surface)] p-5">
              <div className="rounded-3xl bg-[var(--surface-strong)] p-4">
                <p className="text-sm text-[var(--muted)]">Response time</p>
                <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">Within 24 hours</p>
              </div>
              <div className="rounded-3xl bg-[var(--surface-strong)] p-4">
                <p className="text-sm text-[var(--muted)]">Project type</p>
                <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">Web design & UI systems</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ContactPage;
