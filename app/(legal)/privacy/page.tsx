
import LegalPageLayout from "@/app/components/legal/legalPageLayout";

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="Your privacy matters to us. This policy explains what information Wasla collects, how we use it, when we share it, and how you can exercise your privacy rights."
      sections={[
        {
          title: "Introduction",
          content: (
            <>
              <p>
                This Privacy Policy describes how Wasla collects,
                uses, stores, and shares personal information when
                you access or use our platform.
              </p>
              <p>
                Wasla is operated by [Full Legal Entity Name],
                located at [Official Business Address].
              </p>
              <p>
                By using Wasla, you acknowledge this policy.
                Where applicable law requires consent for a particular
                processing activity, we will request that consent
                separately.
              </p>
            </>
          ),
        },
        {
          title: "Information We Collect",
          content: (
            <>
              <p>
                Depending on the features you use, we may collect
                the following categories of information:
              </p>

              <h3 className="font-semibold text-gray-800">
                A. Account and Contact Information
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Full name.</li>
                <li>Email address.</li>
                <li>Phone number.</li>
                <li>Account credentials and authentication information.</li>
                <li>Account type and profile information.</li>
              </ul>

              <h3 className="font-semibold text-gray-800">
                B. Provider Verification Information
              </h3>
              <p>
                Service providers may be asked to submit additional
                information, including:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>National identification details.</li>
                <li>Identity document images.</li>
                <li>Professional category and experience.</li>
                <li>Biography and other professional information.</li>
                <li>Verification status and related records.</li>
              </ul>

              <h3 className="font-semibold text-gray-800">
                C. Location Information
              </h3>
              <p>
                With your permission or when you manually provide it,
                we may collect latitude, longitude, city, and service
                location information to support nearby professional
                discovery, service requests, and public reporting.
              </p>

              <h3 className="font-semibold text-gray-800">
                D. Service and Transaction Information
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Services you view, request, or provide.</li>
                <li>Offers, accepted prices, and service request details.</li>
                <li>Appointment information and request status.</li>
                <li>Payment status, transaction references, and related records.</li>
                <li>Disputes, cancellations, and support communications.</li>
              </ul>

              <h3 className="font-semibold text-gray-800">
                E. Communication and Community Information
              </h3>
              <p>
                We may process messages, chat conversations, posts,
                comments, reviews, and other information you submit
                through Wasla's community and communication features.
              </p>

              <h3 className="font-semibold text-gray-800">
                F. Reports and Uploaded Media
              </h3>
              <p>
                When submitting public damage reports or other reports,
                we may collect descriptions, photographs, location
                coordinates, timestamps, and related evidence.
              </p>

              <h3 className="font-semibold text-gray-800">
                G. Technical Information
              </h3>
              <p>
                We may collect technical information such as IP
                addresses, device and browser details, access logs,
                and necessary cookie or local-storage information
                used for authentication, security, and platform
                functionality, where implemented.
              </p>
            </>
          ),
        },
        {
          title: "How We Use Your Information",
          content: (
            <>
              <p>We use collected information for purposes such as:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Creating and managing user accounts.</li>
                <li>Authenticating users and securing accounts.</li>
                <li>Verifying service providers and reviewing their applications.</li>
                <li>Connecting customers with relevant professionals.</li>
                <li>Processing service requests, offers, and transactions.</li>
                <li>Facilitating communication between customers and providers.</li>
                <li>Displaying public reports and relevant map information.</li>
                <li>Generating AI-assisted damage analysis.</li>
                <li>Responding to support requests and resolving disputes.</li>
                <li>Detecting fraud, abuse, and security threats.</li>
                <li>Complying with applicable legal obligations.</li>
                <li>Maintaining, improving, and troubleshooting the platform.</li>
              </ul>
              <p>
                We process personal information on legal grounds
                permitted by applicable law, which may include
                your consent, providing a service you request,
                compliance with legal obligations, or another
                applicable lawful basis.
              </p>
            </>
          ),
        },
        {
          title: "Location Information and Public Reports",
          content: (
            <>
              <p>
                Location information helps Wasla display nearby
                professionals and connect customers with service
                providers.
              </p>
              <p>
                Your device may request permission to access its
                location. You can manage this permission through
                your browser or device settings. You can also
                manually enter a location where supported.
              </p>
              <p>
                When you request a service, relevant service location
                and contact information may be shared with the
                selected provider to enable the requested service.
              </p>
              <p>
                Public reports are different from private service
                requests. Information submitted for publication as
                a public report, including its description, uploaded
                evidence, and report location, may be displayed to
                other users or publicly on the Wasla map.
              </p>
              <p>
                Do not include phone numbers, identity documents,
                private addresses, or other sensitive personal
                information in public reports unless you are
                specifically authorized and publication is appropriate.
              </p>
            </>
          ),
        },
        {
          title: "AI-Assisted Damage Analysis",
          content: (
            <>
              <p>
                Wasla may use artificial intelligence services to
                analyze images and descriptions submitted for
                damage reports.
              </p>
              <p>
                Submitted images and relevant descriptions may be
                processed by our backend systems and AI service
                providers to generate information such as damage
                type, estimated severity, confidence, and explanations.
              </p>
              <p>
                AI outputs are estimates and may be inaccurate.
                They should not be treated as professional
                engineering assessments or official decisions.
              </p>
              <p>
                We should not use identity verification documents
                for damage analysis unless a separate, clearly
                disclosed purpose and valid legal basis apply.
              </p>
            </>
          ),
        },
        {
          title: "When We Share Information",
          content: (
            <>
              <p>
                We may share relevant information with the following
                categories of recipients when necessary for the
                purposes described in this policy:
              </p>

              <h3 className="font-semibold text-gray-800">
                A. Customers and Service Providers
              </h3>
              <p>
                When a service request requires it, relevant customer
                and provider information may be shared between the
                parties so they can communicate and complete the
                requested service.
              </p>

              <h3 className="font-semibold text-gray-800">
                B. Service Providers and Technology Partners
              </h3>
              <p>
                We may use third-party companies for hosting,
                infrastructure, email delivery, authentication,
                maps, communication, and AI processing.
                These providers may process information on our
                behalf as necessary to deliver their services.
              </p>

              <h3 className="font-semibold text-gray-800">
                C. Payment Providers
              </h3>
              <p>
                Where payments are available, relevant transaction
                information may be shared with payment processors
                to authorize and complete transactions.
              </p>

              <h3 className="font-semibold text-gray-800">
                D. Public Authorities and Legal Requests
              </h3>
              <p>
                We may disclose information when required by
                applicable law, valid legal requests, or to protect
                the rights, safety, and security of users and Wasla.
              </p>

              <p>
                We do not make personal information publicly
                available merely because you register for an account.
                Public visibility is associated with features and
                content you choose or are clearly informed to publish.
              </p>
            </>
          ),
        },
        {
          title: "Payments and Financial Information",
          content: (
            <>
              <p>
                If Wasla supports online payments, transactions may
                be handled by third-party payment processors.
              </p>
              <p>
                We may receive payment confirmation, transaction
                references, amounts, and payment status from these
                providers.
              </p>
              <p>
                Payment card details should be handled by the
                applicable payment processor according to its
                security and privacy practices. The information
                actually collected by Wasla depends on the payment
                integration used.
              </p>
            </>
          ),
        },
        {
          title: "Data Retention",
          content: (
            <>
              <p>
                We retain personal information only for as long as
                reasonably necessary for the purposes for which
                it was collected, subject to applicable legal
                requirements.
              </p>
              <p>
                Retention periods may depend on:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Whether your account remains active.</li>
                <li>The status of service requests and transactions.</li>
                <li>Provider verification and compliance requirements.</li>
                <li>Disputes, complaints, or security investigations.</li>
                <li>Applicable statutory record-keeping obligations.</li>
              </ul>
              <p>
                When information is no longer required, it will be
                deleted or anonymized where appropriate and legally
                permitted.
              </p>
            </>
          ),
        },
        {
          title: "Information Security",
          content: (
            <>
              <p>
                We use appropriate technical and organizational
                safeguards designed to protect personal information
                against unauthorized access, loss, alteration,
                disclosure, and misuse.
              </p>
              <p>
                Security measures may include access controls,
                authentication, encryption where implemented,
                secure infrastructure, and monitoring.
              </p>
              <p>
                No internet-based system can guarantee absolute
                security. Users should protect their passwords,
                avoid sharing verification codes, and notify us
                if they suspect unauthorized account access.
              </p>
            </>
          ),
        },
        {
          title: "Your Privacy Rights",
          content: (
            <>
              <p>
                Subject to applicable law and its conditions,
                you may have rights concerning your personal
                information, including the right to:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Request access to your personal information.</li>
                <li>Request correction of inaccurate information.</li>
                <li>Request deletion where legally permitted.</li>
                <li>Withdraw consent where processing relies on consent.</li>
                <li>Object to or request restriction of certain processing activities where available under applicable law.</li>
              </ul>
              <p>
                To exercise a privacy right, contact us using the
                details provided below. We may need to verify
                your identity before processing your request.
              </p>
              <p>
                Some information may need to be retained where
                required or permitted by law.
              </p>
            </>
          ),
        },
        {
          title: "International Data Transfers",
          content: (
            <>
              <p>
                Some service providers or technical infrastructure
                used by Wasla may process or store information
                outside Egypt.
              </p>
              <p>
                Where personal information is transferred
                internationally, we will address applicable
                legal requirements, including required permissions,
                safeguards, and other transfer conditions.
              </p>
            </>
          ),
        },
        {
          title: "Cookies and Similar Technologies",
          content: (
            <>
              <p>
                Wasla may use cookies, local storage, and similar
                technologies for necessary functions such as
                authentication, maintaining sessions, security,
                and remembering certain preferences.
              </p>
              <p>
                You may control some storage and cookie settings
                through your browser. Disabling necessary
                technologies may affect certain platform features.
              </p>
            </>
          ),
        },
        {
          title: "Third-Party Services",
          content: (
            <>
              <p>
                Wasla may integrate with external websites,
                services, payment processors, mapping services,
                or technology providers.
              </p>
              <p>
                These third parties may have their own privacy
                policies and terms. We encourage you to review
                their policies when interacting with their
                services.
              </p>
            </>
          ),
        },
        {
          title: "Children's Privacy",
          content: (
            <>
              <p>
                Wasla is not designed for children to create
                independent accounts or use restricted services
                without appropriate legal authorization.
              </p>
              <p>
                We do not knowingly collect children's personal
                information in circumstances prohibited by
                applicable law. If you believe that a child
                has provided personal information improperly,
                contact us so we can review the situation.
              </p>
            </>
          ),
        },
        {
          title: "Changes to This Policy",
          content: (
            <>
              <p>
                We may update this Privacy Policy to reflect
                changes in our services, technology, or legal
                requirements.
              </p>
              <p>
                Updated versions will be published on this page
                with a revised update date. Where required,
                we will provide additional notice or obtain
                consent before applying material changes.
              </p>
              <p>
                We encourage you to review this page periodically.
              </p>
            </>
          ),
        },
        {
          title: "Contact and Privacy Requests",
          content: (
            <>
              <p>
                For questions, concerns, or requests about
                personal information, contact:
              </p>
              <p>
                Organization: [Full Legal Entity Name]
              </p>
              <p>
                Address: [Official Business Address]
              </p>
              <p>
                Privacy contact: [Privacy Contact Email]
              </p>
              <p>
                Please include enough information for us to
                identify your account and understand your
                request. Do not send passwords or OTP codes.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
