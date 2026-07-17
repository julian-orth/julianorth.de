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
    title: isGerman
      ? "Datenschutzerklärung | Julian Orth"
      : "Privacy Policy | Julian Orth",
    description: isGerman
      ? "Datenschutzerklärung und Informationen zur Datenverarbeitung"
      : "Privacy policy and information on data processing",
  };
}

export default async function DatenschutzPage({
  params,
}: {
  params: Promise<LocaleParams>;
}) {
  const { locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";

  const t =
    currentLocale === "de"
      ? {
          title: "Datenschutzerklärung",
          section1: "1. Datenschutz auf einen Blick",
          section1a: "Allgemeine Hinweise",
          section1aBody:
            "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen entnehmen Sie dieser Datenschutzerklärung.",
          section1b: "Datenerfassung auf dieser Website",
          q1: "Wer ist verantwortlich für die Datenerfassung auf dieser Website?",
          a1: "Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten finden Sie im Abschnitt 'Hinweis zur verantwortlichen Stelle'.",
          q2: "Wie erfassen wir Ihre Daten?",
          a2: "Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen, z. B. durch Eingaben in ein Kontaktformular. Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten wie Browser, Betriebssystem oder Uhrzeit des Seitenaufrufs.",
          q3: "Wofür nutzen wir Ihre Daten?",
          a3: "Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.",
          q4: "Welche Rechte haben Sie bezüglich Ihrer Daten?",
          a4: "Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten. Sie haben außerdem ein Recht auf Berichtigung oder Löschung dieser Daten, auf Widerruf einer erteilten Einwilligung sowie unter bestimmten Voraussetzungen auf Einschränkung der Verarbeitung. Zusätzlich steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.",
          section2: "2. Hosting",
          section2b: "Externes Hosting",
          section2p1:
            "Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, können auf den Servern des Hosters gespeichert werden. Hierbei kann es sich insbesondere um IP-Adressen, Kontaktanfragen sowie Meta- und Kommunikationsdaten handeln.",
          section2p2:
            "Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots (Art. 6 Abs. 1 lit. f DSGVO). Sofern eine Einwilligung abgefragt wurde, erfolgt die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TTDSG.",
          section2p3:
            "Der Hoster verarbeitet Ihre Daten nur insoweit, wie dies zur Erfüllung seiner Leistungspflichten erforderlich ist und befolgt unsere Weisungen.",
          section3: "3. Allgemeine Hinweise und Pflichtinformationen",
          section3a: "Datenschutz",
          section3aP1:
            "Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.",
          section3aP2:
            "Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Wir weisen darauf hin, dass die Datenübertragung im Internet Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.",
          section3b: "Hinweis zur verantwortlichen Stelle",
          section3bP1:
            "Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:",
          section3bP2:
            "Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten entscheidet.",
          section3c: "Speicherdauer",
          section3cBody:
            "Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck der Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung widerrufen, werden Ihre Daten gelöscht, sofern keine anderen rechtlich zulässigen Gründe für die Speicherung bestehen.",
          section3d: "Widerruf Ihrer Einwilligung zur Datenverarbeitung",
          section3dBody:
            "Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen.",
          section3e: "SSL- bzw. TLS-Verschlüsselung",
          section3eBody:
            "Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an 'https://' und dem Schloss-Symbol in der Browserzeile.",
          section4: "4. Datenerfassung auf dieser Website",
          section4a: "Server-Logdateien",
          section4aP1:
            "Der Provider der Seiten erhebt und speichert automatisch Informationen in Server-Logdateien, die Ihr Browser automatisch übermittelt.",
          logItems: [
            "Browsertyp und Browserversion",
            "verwendetes Betriebssystem",
            "Referrer URL",
            "Hostname des zugreifenden Rechners",
            "Uhrzeit der Serveranfrage",
            "IP-Adresse",
          ],
          section4aP2:
            "Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Die Erfassung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.",
          subject: "Datenschutz",
        }
      : {
          title: "Privacy Policy",
          section1: "1. Data protection at a glance",
          section1a: "General information",
          section1aBody:
            "The following notes provide a simple overview of what happens to your personal data when you visit this website. Personal data is any data that can identify you personally. Detailed information can be found in this privacy policy.",
          section1b: "Data collection on this website",
          q1: "Who is responsible for data collection on this website?",
          a1: "Data processing on this website is carried out by the website operator. You can find the operator's contact details in the section 'Information about the responsible party'.",
          q2: "How do we collect your data?",
          a2: "Your data is collected when you provide it to us, for example by entering data in a contact form. Other data is collected automatically, or after your consent, by our IT systems when you visit the website. This mainly includes technical data such as browser, operating system, or time of page access.",
          q3: "What do we use your data for?",
          a3: "Some data is collected to ensure the error-free provision of the website. Other data may be used to analyze user behavior.",
          q4: "What rights do you have regarding your data?",
          a4: "You have the right at any time to receive information free of charge about the origin, recipient, and purpose of your stored personal data. You also have a right to request correction or deletion of this data, to revoke consent, and under certain conditions to request restriction of processing. You also have the right to lodge a complaint with the competent supervisory authority.",
          section2: "2. Hosting",
          section2b: "External hosting",
          section2p1:
            "This website is hosted externally. Personal data collected on this website may be stored on the servers of the hosting provider. This may include IP addresses, contact requests, and meta and communication data.",
          section2p2:
            "External hosting is carried out for the purpose of fulfilling contracts with potential and existing customers (Art. 6 para. 1 lit. b GDPR) and in the interest of secure, fast, and efficient provision of our online offering (Art. 6 para. 1 lit. f GDPR). If consent was requested, processing takes place on the basis of Art. 6 para. 1 lit. a GDPR and section 25 para. 1 TTDSG.",
          section2p3:
            "The host will process your data only to the extent required to fulfill its service obligations and will follow our instructions.",
          section3: "3. General notes and mandatory information",
          section3a: "Data protection",
          section3aP1:
            "The operators of this website take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with legal data protection regulations and this privacy policy.",
          section3aP2:
            "When you use this website, various personal data is collected. Please note that data transmission on the Internet can have security gaps. Complete protection from third-party access is not possible.",
          section3b: "Information about the responsible party",
          section3bP1:
            "The responsible party for data processing on this website is:",
          section3bP2:
            "The responsible party is the natural or legal person who alone or jointly with others decides on the purposes and means of processing personal data.",
          section3c: "Storage duration",
          section3cBody:
            "Unless a more specific storage period has been stated in this privacy policy, your personal data remains with us until the purpose for data processing no longer applies. If you assert a justified request for deletion or revoke your consent, your data will be deleted unless other legally permissible reasons for storage exist.",
          section3d: "Revocation of your consent to data processing",
          section3dBody:
            "Many data processing operations are only possible with your express consent. You can revoke consent already given at any time with effect for the future.",
          section3e: "SSL or TLS encryption",
          section3eBody:
            "For security reasons and to protect confidential content, this site uses SSL or TLS encryption. You can recognize an encrypted connection by 'https://' and the lock icon in your browser bar.",
          section4: "4. Data collection on this website",
          section4a: "Server log files",
          section4aP1:
            "The provider of the pages automatically collects and stores information in server log files that your browser automatically transmits.",
          logItems: [
            "Browser type and browser version",
            "Operating system used",
            "Referrer URL",
            "Host name of the accessing computer",
            "Time of the server request",
            "IP address",
          ],
          section4aP2:
            "This data is not merged with other data sources. Collection is based on Art. 6 para. 1 lit. f GDPR.",
          subject: "Privacy",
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
            <h2>{t.section1}</h2>
            <h3>{t.section1a}</h3>
            <p>{t.section1aBody}</p>
            <h3>{t.section1b}</h3>
            <h4>{t.q1}</h4>
            <p>{t.a1}</p>
            <h4>{t.q2}</h4>
            <p>{t.a2}</p>
            <h4>{t.q3}</h4>
            <p>{t.a3}</p>
            <h4>{t.q4}</h4>
            <p>{t.a4}</p>
          </section>

          <section className="legal-section">
            <h2>{t.section2}</h2>
            <h3>{t.section2b}</h3>
            <p>{t.section2p1}</p>
            <p>{t.section2p2}</p>
            <p>{t.section2p3}</p>
          </section>

          <section className="legal-section">
            <h2>{t.section3}</h2>
            <h3>{t.section3a}</h3>
            <p>{t.section3aP1}</p>
            <p>{t.section3aP2}</p>

            <h3>{t.section3b}</h3>
            <p>{t.section3bP1}</p>
            <p>
              Julian Orth
              <br />
              E-Mail: <ProtectedEmail className="legal-link" textOnly />
            </p>
            <p>{t.section3bP2}</p>

            <h3>{t.section3c}</h3>
            <p>{t.section3cBody}</p>

            <h3>{t.section3d}</h3>
            <p>{t.section3dBody}</p>

            <h3>{t.section3e}</h3>
            <p>{t.section3eBody}</p>
          </section>

          <section className="legal-section">
            <h2>{t.section4}</h2>
            <h3>{t.section4a}</h3>
            <p>{t.section4aP1}</p>
            <ul>
              {t.logItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{t.section4aP2}</p>
          </section>
        </div>
      </div>
    </>
  );
}
