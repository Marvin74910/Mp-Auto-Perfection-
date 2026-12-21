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
        <div className="container-page max-w-3xl space-y-10 text-silk [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-pearl [&_p]:leading-relaxed">
          <div>
            <h2>Éditeur du site</h2>
            <p>
              {site.legal.owner}, {site.legal.status}
              <br />
              Adresse : {site.legal.street}, {site.basePostalCode} {site.baseCity}
              <br />
              SIREN : {site.legal.siren} — SIRET : {site.legal.siret}
              <br />
              TVA : {site.legal.vat}
              <br />
              Téléphone : {site.phoneDisplay} — E-mail : {site.email}
              <br />
              Directeur de la publication : {site.legal.ownerName}
            </p>
          </div>
          {site.legal.mediator ? (
            <div>
              <h2>Médiation de la consommation</h2>
              <p>
                En cas de litige, vous pouvez recourir gratuitement au médiateur de la consommation :{" "}
                {site.legal.mediator}
              </p>
            </div>
          ) : null}
          <div>
            <h2>Hébergement</h2>
            <p>{site.legal.host}</p>
          </div>
          <div>
            <h2>Données personnelles (RGPD)</h2>
            <p>
              Les informations saisies dans le formulaire de devis (prestation, nom, téléphone, e-mail facultatif,
              ville, précisions et description du besoin) sont transmises par e-mail à {site.name} via le service
              d&apos;envoi Resend (Resend Inc., États-Unis), qui agit comme sous-traitant technique. Elles servent
              uniquement à répondre à votre demande et ne sont ni cédées ni revendues. Le site lui-même ne conserve
              aucune donnée de formulaire.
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
