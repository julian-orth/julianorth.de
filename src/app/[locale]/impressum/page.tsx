import { Metadata } from "next";
import { ProtectedEmail } from "@/components/ProtectedEmail";

export const metadata: Metadata = {
  title: "Legal Notice | Julian Orth",
  description: "Legal notice and information",
};

export default function Impressum() {
  return (
    <div className="min-h-screen pt-24 pb-16 sm:pt-28 md:pt-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0a0a0f] text-gray-900 dark:text-gray-100">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
          Legal Notice
        </h1>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Information according to § 5 TMG
          </h2>
          <p className="mb-2 text-gray-700 dark:text-gray-300">
            <strong>Julian Orth</strong>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Contact
          </h2>
          <p className="mb-2 text-gray-700 dark:text-gray-300">
            Email:{" "}
            <ProtectedEmail
              className="text-purple-600 dark:text-purple-400 hover:underline"
              subject="Legal Notice"
            />
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Responsible for content according to § 55 Abs. 2 RStV
          </h2>
          <p className="mb-2 text-gray-700 dark:text-gray-300">Julian Orth</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            EU Dispute Resolution
          </h2>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            The European Commission provides a platform for online dispute
            resolution (ODR):
            <a
              href="https://ec.europa.eu/consumers/odr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 dark:text-purple-400 hover:underline ml-1"
            >
              https://ec.europa.eu/consumers/odr
            </a>
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            You can find our email address at the top of this legal notice.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Consumer Dispute Resolution / Universal Arbitration Board
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            We are neither willing nor obliged to participate in dispute
            resolution proceedings before a consumer arbitration board.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Liability for Content
          </h2>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            As a service provider, we are responsible for our own content on
            these pages in accordance with § 7 Abs.1 TMG under general law.
            However, according to §§ 8 to 10 TMG, we are not obliged as a
            service provider to monitor transmitted or stored third-party
            information or to investigate circumstances that indicate illegal
            activity.
          </p>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            Obligations to remove or block the use of information under general
            law remain unaffected. However, liability in this regard is only
            possible from the point in time at which a concrete infringement of
            the law becomes known. If we become aware of any such infringements,
            we will remove this content immediately.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Liability for Links
          </h2>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            Our offer contains links to external third-party websites over whose
            content we have no influence. Therefore, we cannot assume any
            liability for this external content. The respective provider or
            operator of the pages is always responsible for the content of the
            linked pages. The linked pages were checked for possible legal
            violations at the time of linking. Illegal content was not
            recognizable at the time of linking.
          </p>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            However, permanent monitoring of the content of the linked pages is
            not reasonable without concrete evidence of an infringement. If we
            become aware of any infringements, we will remove such links
            immediately.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Copyright</h2>
          <p className="mb-4">
            The content and works created by the site operators on these pages
            are subject to German copyright law. Duplication, processing,
            distribution and any kind of exploitation outside the limits of
            copyright require the written consent of the respective author or
            creator. Downloads and copies of this site are only permitted for
            private, non-commercial use.
          </p>
          <p className="mb-4">
            Insofar as the content on this site was not created by the operator,
            the copyrights of third parties are respected. In particular,
            third-party content is identified as such. Should you nevertheless
            become aware of a copyright infringement, please inform us
            accordingly. If we become aware of any infringements, we will remove
            such content immediately.
          </p>
        </section>
      </div>
    </div>
  );
}
