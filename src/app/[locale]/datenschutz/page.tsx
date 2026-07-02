import { Metadata } from "next";
import { ProtectedEmail } from "@/components/ProtectedEmail";

export const metadata: Metadata = {
  title: "Privacy Policy | Julian Orth",
  description: "Privacy policy and data processing information",
};

export default function Datenschutz() {
  return (
    <div className="min-h-screen pt-24 pb-16 sm:pt-28 md:pt-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0a0a0f] text-gray-900 dark:text-gray-100">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
          Privacy Policy
        </h1>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            1. Data Protection at a Glance
          </h2>

          <h3 className="text-xl font-semibold mb-3 mt-6 text-gray-800 dark:text-gray-200">
            General Information
          </h3>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            The following information provides a simple overview of what happens
            to your personal data when you visit this website. Personal data is
            any data that can personally identify you. For detailed information
            on data protection, please refer to our privacy policy listed below
            this text.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-6 text-gray-800 dark:text-gray-200">
            Data Collection on This Website
          </h3>
          <p className="mb-2 text-gray-700 dark:text-gray-300">
            <strong>
              Who is responsible for data collection on this website?
            </strong>
          </p>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            Data processing on this website is carried out by the website
            operator. You can find the operator's contact details in the
            "Information about the Responsible Party" section of this privacy
            policy.
          </p>

          <p className="mb-2">
            <strong>How do we collect your data?</strong>
          </p>
          <p className="mb-4">
            Your data is collected on the one hand by you providing it to us.
            This could, for example, be data that you enter into a contact form.
          </p>
          <p className="mb-4">
            Other data is collected automatically or with your consent when you
            visit the website by our IT systems. This is mainly technical data
            (e.g. internet browser, operating system or time of page access).
            This data is collected automatically as soon as you enter this
            website.
          </p>

          <p className="mb-2">
            <strong>What do we use your data for?</strong>
          </p>
          <p className="mb-4">
            Some of the data is collected to ensure error-free provision of the
            website. Other data may be used to analyze your user behavior.
          </p>

          <p className="mb-2">
            <strong>What rights do you have regarding your data?</strong>
          </p>
          <p className="mb-4">
            You have the right to receive information about the origin,
            recipient and purpose of your stored personal data free of charge at
            any time. You also have the right to request the correction or
            deletion of this data. If you have given consent to data processing,
            you can revoke this consent at any time for the future. You also
            have the right, under certain circumstances, to request the
            restriction of the processing of your personal data. Furthermore,
            you have the right to lodge a complaint with the competent
            supervisory authority.
          </p>
          <p className="mb-4">
            You can contact us at any time regarding this and other questions
            about data protection.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Hosting</h2>
          <p className="mb-4">
            We host the content of our website with the following provider:
          </p>

          <h3 className="text-xl font-semibold mb-3">External Hosting</h3>
          <p className="mb-4">
            This website is hosted externally. The personal data collected on
            this website is stored on the servers of the host(s). This may
            primarily include IP addresses, contact requests, meta and
            communication data, contract data, contact details, names, website
            access and other data generated via a website.
          </p>
          <p className="mb-4">
            External hosting is carried out for the purpose of contract
            fulfillment towards our potential and existing customers (Art. 6
            para. 1 lit. b GDPR) and in the interest of secure, fast and
            efficient provision of our online offer by a professional provider
            (Art. 6 para. 1 lit. f GDPR). If appropriate consent has been
            requested, processing is carried out exclusively on the basis of
            Art. 6 para. 1 lit. a GDPR and § 25 para. 1 TTDSG, insofar as the
            consent includes the storage of cookies or access to information in
            the user's end device (e.g. device fingerprinting) within the
            meaning of the TTDSG. Consent can be revoked at any time.
          </p>
          <p className="mb-4">
            Our host(s) will only process your data to the extent necessary to
            fulfill their performance obligations and follow our instructions
            regarding this data.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            3. General Information and Mandatory Information
          </h2>

          <h3 className="text-xl font-semibold mb-3 mt-6">Data Protection</h3>
          <p className="mb-4">
            The operators of these pages take the protection of your personal
            data very seriously. We treat your personal data confidentially and
            in accordance with statutory data protection regulations and this
            privacy policy.
          </p>
          <p className="mb-4">
            When you use this website, various personal data is collected.
            Personal data is data that can personally identify you. This privacy
            policy explains what data we collect and what we use it for. It also
            explains how and for what purpose this happens.
          </p>
          <p className="mb-4">
            We would like to point out that data transmission over the Internet
            (e.g. when communicating by email) can have security gaps. Complete
            protection of data from access by third parties is not possible.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-6">
            Information About the Responsible Party
          </h3>
          <p className="mb-4">
            The responsible party for data processing on this website is:
          </p>
          <p className="mb-2">Julian Orth</p>

          <p className="mb-4">
            Email:{" "}
            <ProtectedEmail
              className="text-purple-600 dark:text-purple-400 hover:underline"
              subject="Privacy"
            />
          </p>
          <p className="mb-4">
            The responsible party is the natural or legal person who, alone or
            jointly with others, decides on the purposes and means of processing
            personal data (e.g. names, email addresses, etc.).
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-6">Storage Duration</h3>
          <p className="mb-4">
            Unless a more specific storage period has been specified within this
            privacy policy, your personal data will remain with us until the
            purpose for data processing no longer applies. If you assert a
            legitimate request for deletion or revoke consent to data
            processing, your data will be deleted unless we have other legally
            permissible reasons for storing your personal data (e.g. tax or
            commercial retention periods); in the latter case, the deletion
            takes place after these reasons no longer apply.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-6">
            Revocation of Your Consent to Data Processing
          </h3>
          <p className="mb-4">
            Many data processing operations are only possible with your express
            consent. You can revoke consent you have already given at any time.
            The lawfulness of the data processing carried out until the
            revocation remains unaffected by the revocation.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-6">
            SSL or TLS Encryption
          </h3>
          <p className="mb-4">
            For security reasons and to protect the transmission of confidential
            content, such as orders or inquiries that you send to us as the site
            operator, this site uses SSL or TLS encryption. You can recognize an
            encrypted connection by the fact that the address line of the
            browser changes from "http://" to "https://" and by the lock symbol
            in your browser line.
          </p>
          <p className="mb-4">
            If SSL or TLS encryption is activated, the data you transmit to us
            cannot be read by third parties.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            4. Data Collection on This Website
          </h2>

          <h3 className="text-xl font-semibold mb-3 mt-6">Server Log Files</h3>
          <p className="mb-4">
            The provider of the pages automatically collects and stores
            information in so-called server log files, which your browser
            automatically transmits to us. These are:
          </p>
          <ul className="list-disc list-inside mb-4 space-y-1">
            <li>Browser type and browser version</li>
            <li>Operating system used</li>
            <li>Referrer URL</li>
            <li>Host name of the accessing computer</li>
            <li>Time of the server request</li>
            <li>IP address</li>
          </ul>
          <p className="mb-4">
            This data is not merged with other data sources.
          </p>
          <p className="mb-4">
            The collection of this data is based on Art. 6 para. 1 lit. f GDPR.
            The website operator has a legitimate interest in the technically
            error-free presentation and optimization of their website – for
            this, the server log files must be recorded.
          </p>
        </section>
      </div>
    </div>
  );
}
