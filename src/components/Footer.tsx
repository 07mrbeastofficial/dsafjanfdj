import { CONTACT_EMAIL } from "@/data/models";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-obsidian-950 py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-semibold text-zinc-100">2BD</span>
          <span className="text-zinc-700">/</span>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-500">
          <a href="#pricing" className="transition-colors hover:text-zinc-200">
            1:1 Pricing
          </a>
          <a href="#tools" className="transition-colors hover:text-zinc-200">
            Client Tools
          </a>
          <a href="#integration" className="transition-colors hover:text-zinc-200">
            Integration
          </a>
          <a href="#contact" className="transition-colors hover:text-zinc-200">
            Contact
          </a>
          <span className="text-zinc-700">·</span>
          <span>&copy; 2026 2BD Inference</span>
        </div>
      </div>
    </footer>
  );
}
