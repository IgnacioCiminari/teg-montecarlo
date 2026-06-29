import Navbar from "./Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 font-sans selection:bg-red-500/30">
      <Navbar />
      <main className="mx-auto max-w-screen-xl px-4 py-8 md:px-6 animate-in fade-in duration-500">
        {children}
      </main>
    </div>
  );
}
