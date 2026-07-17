import type { Metadata } from "next";
import { ProtectedEmail } from "../../../components/ProtectedEmail";
import SiteHeader from "../../../components/SiteHeader";

type LocaleParams = {
  locale: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isGerman = locale !== "en";

  return {
    title: isGerman ? "Impressum | Julian Orth" : "Imprint | Julian Orth",
    description: isGerman
      ? "Impressum und rechtliche Hinweise"
      : "Imprint and legal information",
  };
}

export default async function ImpressumPage({
  params,
}: {
  params: Promise<LocaleParams>;
}) {
  const { locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";

  const t =
    currentLocale === "de"
      ? {
          title: "Impressum",
          infoTitle: "Angaben gemäß § 5 TMG",
          contactTitle: "Kontakt",
          responsibleTitle:
            "Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV",
          euTitle: "EU-Streitschlichtung",
          euBody:
            "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:",
          euFoot: "Unsere E-Mail-Adresse finden Sie oben im Impressum.",
          arbitrationTitle:
            "Verbraucherstreitbeilegung / Universalschlichtungsstelle",
          arbitrationBody:
            "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
          liabilityContentTitle: "Haftung für Inhalte",
          liabilityContentP1:
            "Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.",
          liabilityContentP2:
            "Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.",
          liabilityLinksTitle: "Haftung für Links",
          liabilityLinksP1:
            "Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.",
          liabilityLinksP2:
            "Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.",
          copyrightTitle: "Urheberrecht",
          copyrightP1:
            "Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.",
          copyrightP2:
            "Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.",
          subject: "Impressum",
        }
      : {
          title: "Imprint",
          infoTitle: "Information according to § 5 TMG",
          contactTitle: "Contact",
          responsibleTitle:
            "Responsible for content according to § 55 Abs. 2 RStV",
          euTitle: "EU Dispute Resolution",
          euBody:
            "The European Commission provides a platform for online dispute resolution (ODR):",
          euFoot: "You can find our email address at the top of this imprint.",
          arbitrationTitle:
            "Consumer Dispute Resolution / Universal Arbitration Board",
          arbitrationBody:
            "We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
          liabilityContentTitle: "Liability for Content",
          liabilityContentP1:
            "As a service provider, we are responsible for our own content on these pages in accordance with § 7 Abs.1 TMG under general law. However, according to §§ 8 to 10 TMG, we are not obliged as a service provider to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.",
          liabilityContentP2:
            "Obligations to remove or block the use of information under general law remain unaffected. However, liability in this regard is only possible from the point in time at which a concrete infringement of law becomes known. If we become aware of any such infringements, we will remove this content immediately.",
          liabilityLinksTitle: "Liability for Links",
          liabilityLinksP1:
            "Our website contains links to external third-party websites, over whose contents we have no control. Therefore, we cannot assume any liability for such external contents. The respective provider or operator of the linked pages is always responsible for the contents of those pages. The linked pages were checked for possible legal violations at the time of linking. Illegal contents were not recognizable at the time of linking.",
          liabilityLinksP2:
            "Permanent monitoring of the contents of linked pages is not reasonable without concrete evidence of a violation. If we become aware of any infringements, we will remove such links immediately.",
          copyrightTitle: "Copyright",
          copyrightP1:
            "The contents and works created by the site operators on these pages are subject to German copyright law. Duplication, processing, distribution, and any type of exploitation outside the limits of copyright require the written consent of the respective author or creator. Downloads and copies of this site are only permitted for private, non-commercial use.",
          copyrightP2:
            "Insofar as the contents on this site were not created by the operator, third-party copyrights are respected. In particular, third-party contents are marked as such. Should you nevertheless become aware of a copyright infringement, please notify us accordingly. If we become aware of any infringements, we will remove such contents immediately.",
          subject: "Imprint",
        };

  return (
    <>
      <SiteHeader
        locale={currentLocale}
        brand="julian.orth"
        labels={{
          work: currentLocale === "de" ? "Projekte" : "Projects",
          about: currentLocale === "de" ? "Über mich" : "About",
          contact: currentLocale === "de" ? "Kontakt" : "Contact",
        }}
      />
      <div className="legal-page">
        <div className="legal-container">
          <h1>{t.title}</h1>

          <section className="legal-section">
            <h2>{t.infoTitle}</h2>
            <p>
              <strong>Julian Orth</strong>
            </p>
          </section>

          <section className="legal-section">
            <h2>{t.contactTitle}</h2>
            <p>
              E-Mail: <ProtectedEmail className="legal-link" textOnly />
            </p>
          </section>

          <section className="legal-section">
            <h2>{t.responsibleTitle}</h2>
            <p>Julian Orth</p>
          </section>

          <section className="legal-section">
            <h2>{t.euTitle}</h2>
            <p>
              {t.euBody}{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="legal-link"
              >
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
            <p>{t.euFoot}</p>
          </section>

          <section className="legal-section">
            <h2>{t.arbitrationTitle}</h2>
            <p>{t.arbitrationBody}</p>
          </section>

          <section className="legal-section">
            <h2>{t.liabilityContentTitle}</h2>
            <p>{t.liabilityContentP1}</p>
            <p>{t.liabilityContentP2}</p>
          </section>

          <section className="legal-section">
            <h2>{t.liabilityLinksTitle}</h2>
            <p>{t.liabilityLinksP1}</p>
            <p>{t.liabilityLinksP2}</p>
          </section>

          <section className="legal-section">
            <h2>{t.copyrightTitle}</h2>
            <p>{t.copyrightP1}</p>
            <p>{t.copyrightP2}</p>
          </section>
        </div>
      </div>
    </>
  );
}
