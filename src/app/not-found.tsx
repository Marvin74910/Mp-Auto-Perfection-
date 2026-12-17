import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-black text-blanc">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-blanc">Page introuvable</h1>
      <p className="mt-2 text-blanc/70">Cette page n&apos;existe pas ou a été déplacée.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">Retour à l&apos;accueil</Link>
        <Link href="/contact" className="btn-secondary">Demander un devis</Link>
      </div>
    </section>
  );
}
