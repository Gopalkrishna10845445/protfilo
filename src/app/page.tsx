export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-surface-void text-atelier-primary">
      <div className="text-center max-w-xl border border-border-subtle rounded-2xl p-8 bg-surface-panel shadow-elevated">
        <div className="inline-block px-3 py-1 mb-4 text-xs font-mono tracking-widest text-accent-image bg-surface-input rounded-full border border-border-subtle">
          PHASE 4 PREREQUISITE READY
        </div>
        <h1 className="text-3xl font-serif italic mb-3">IMAGINE — The Obsidian Atelier</h1>
        <p className="text-sm text-atelier-secondary font-sans leading-relaxed">
          Workspace environment, configuration, and dependencies verified. Awaiting Increment 1 Studio UI implementation.
        </p>
      </div>
    </main>
  );
}
