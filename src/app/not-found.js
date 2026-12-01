import Link from "next/link";
import { PiArrowLeftLight } from "react-icons/pi";

export default function NotFound() {
  return (
    <main
      id="contenido-principal"
      className="flex-1 max-w-4xl mx-auto px-4 py-24 text-center space-y-5"
    >
      <p className="og-enter-1 text-xs font-mono uppercase tracking-widest text-[var(--brand-accent)]">
        Error 404
      </p>
      <h1 className="og-enter-2 text-3xl md:text-5xl font-semibold tracking-tight text-[#141512]">
        Apartamento o sección no encontrada
      </h1>
      <p className="og-enter-3 text-sm md:text-base text-[#55564E] max-w-md mx-auto">
        El enlace solicitado no está disponible o fue actualizado en nuestro catálogo oficial.
      </p>
      <div className="og-enter-4 pt-2 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/apartamentos"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.98] text-white text-xs font-semibold transition-all"
        >
          <PiArrowLeftLight className="w-4 h-4" />
          <span>Ver apartamentos</span>
        </Link>
        <Link
          href="/"
          className="px-6 py-3 rounded-xl border border-[#E2E0D6] bg-white text-xs font-semibold hover:border-[#141512] active:scale-[0.98] transition-all"
        >
          Ir a portada
        </Link>
      </div>
    </main>
  );
}
