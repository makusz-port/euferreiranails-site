import { Crown } from "./Motifs";
import { defaultBookingLink, site } from "@/data/site";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-3" aria-label={`${site.name} — início`}>
          <span className="font-display text-2xl font-semibold tracking-wide chrome-text">
            {site.monogram}
          </span>
          <Crown className="h-4 w-6 text-pink" />
          <span className="hidden text-sm font-medium tracking-wide text-paper/90 sm:block">
            {site.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-fog md:flex" aria-label="Navegação">
          <a href="#sobre" className="transition-colors hover:text-paper">Sobre</a>
          <a href="#servicos" className="transition-colors hover:text-paper">Serviços</a>
          <a href="#galeria" className="transition-colors hover:text-paper">Galeria</a>
        </nav>

        <a
          href={defaultBookingLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-pink px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-pink-deep hover:shadow-[0_8px_30px_rgba(255,77,141,0.35)] sm:px-5"
        >
          Agendar horário
        </a>
      </div>
    </header>
  );
}
