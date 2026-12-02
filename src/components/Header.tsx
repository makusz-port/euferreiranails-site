import { Crown } from "./Motifs";
import { defaultBookingLink, site } from "@/data/site";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#inicio" className="flex items-center gap-3" aria-label={`${site.name} — início`}>
          <span className="font-display text-[1.7rem] font-semibold leading-none tracking-wide chrome-text">
            {site.monogram}
          </span>
          <Crown className="h-4 w-6 text-pink" />
          <span className="hidden font-display text-lg italic text-paper/90 sm:block">
            {site.name}
          </span>
        </a>

        <nav className="hidden items-center gap-9 text-[0.82rem] font-medium tracking-wide text-fog md:flex" aria-label="Navegação">
          <a href="#sobre" className="transition-colors hover:text-paper">Sobre</a>
          <a href="#servicos" className="transition-colors hover:text-paper">Serviços</a>
          <a href="#galeria" className="transition-colors hover:text-paper">Galeria</a>
        </nav>

        <a
          href={defaultBookingLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-pink px-4 py-2.5 text-sm font-semibold text-[#1a0a12] transition-all duration-300 hover:bg-pink-deep hover:text-white hover:shadow-[0_8px_30px_rgba(255,77,141,0.35)] sm:px-5"
        >
          Agendar horário
        </a>
      </div>
      {/* scroll progress — chrome into pink */}
      <div className="progress-bar absolute inset-x-0 bottom-0 h-[2px]" aria-hidden="true" />
    </header>
  );
}
