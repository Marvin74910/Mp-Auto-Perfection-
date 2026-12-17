import { PageHero } from "@/components/PageHero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const path = "/mentions-legales";

export const metadata = {
  ...pageMetadata({
    title: "Mentions légales & politique de confidentialité",
    description: `Mentions légales et politique de confidentialité du site ${site.name}.`,
    path,
  }),
  robots: { index: false, follow: true },
};

export default function LegalPage() {
  return (
    <>
      <PageHero breadcrumb={{ name: "Mentions légales", path }} title="Mentions légales & confidentialité" />
      <section className="section">
        <div className="container-page max-w-3xl space-y-10 text-blanc/85 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-blanc [&_p]:leading-relaxed">
          <div>
            <h2>Éditeur du site</h2>
            <p>
              {site.legal.owner} — {site.legal.status}
              <br />
              Siège : {site.baseCity} ({site.basePostalCode}), {site.baseRegion}
              <br />
              {site.legal.siret ? <>SIRET : {site.legal.siret}<br /></> : null}
              Téléphone : {site.phoneDisplay} — E-mail : {site.email}
            </p>
          </div>
          <div>
            <h2>Hébergement</h2>
            <p>{site.legal.host}</p>
          </div>
          <div>
            <h2>Données personnelles (RGPD)</h2>
            <p>
              Les informations saisies dans le formulaire de devis (nom, téléphone, ville, description du besoin) sont
              transmises directement par WhatsApp ou e-mail à {site.name}. Elles servent uniquement à répondre à votre
              demande et ne sont ni cédées ni revendues. Le site ne stocke aucune donnée de formulaire sur son serveur.
            </p>
            <p className="mt-3">
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos
              données : écrivez à {site.email}.
            </p>
          </div>
          <div>
            <h2>Cookies</h2>
            <p>Ce site n&apos;utilise aucun cookie publicitaire ni traceur de mesure d&apos;audience.</p>
          </div>
        </div>
      </section>
    </>
  );
}
