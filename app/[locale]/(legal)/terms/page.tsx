import LegalPageLayout from "@/app/components/Ui/legal/legalPageLayout";

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="Welcome to Wasla. These terms explain the rules and responsibilities that apply when using our platform, whether you are a customer, a service provider, or a community member."
      sections={[
        {
          title: "About Wasla",
          content: (
            <>
              <p>
                Wasla is a digital service marketplace that connects customers
                with professionals and service providers. The platform also
                offers communication, community, public reporting, and
                AI-assisted damage analysis features.
              </p>
              <p>
                Unless explicitly stated otherwise, Wasla provides the platform
                through which users discover, communicate with, and request
                services from independent service providers. The provider,
                rather than Wasla, is responsible for performing the agreed
                service.
              </p>
              <p>
                Wasla is operated by [Full Legal Entity Name], registered at
                [Official Business Address].
              </p>
            </>
          ),
        },
        {
          title: "Acceptance of Terms",
          content: (
            <>
              <p>
                By creating an account, accessing, or using Wasla, you
                acknowledge that you have read and agree to these Terms and our
                Privacy Policy.
              </p>
              <p>
                If you do not agree with these terms, you must stop using the
                platform.
              </p>
              <p>
                We may update these terms when our services or applicable
                requirements change. Updated terms will be published on this
                page with a revised date. Where required, we will notify users
                and obtain their agreement.
              </p>
            </>
          ),
        },
        {
          title: "Account Registration and Security",
          content: (
            <>
              <p>
                To access certain features, you must create an account and
                provide accurate, complete, and up-to-date information.
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Provide a valid email address and phone number.</li>
                <li>Keep your login credentials confidential.</li>
                <li>
                  Do not impersonate another person or create fraudulent
                  accounts.
                </li>
                <li>Notify us if you suspect unauthorized account access.</li>
                <li>Keep your profile information accurate.</li>
              </ul>
              <p>
                You are responsible for activities performed through your
                account, subject to applicable law and circumstances outside
                your reasonable control.
              </p>
              <p>
                Wasla may restrict or suspend accounts involved in fraud, abuse,
                impersonation, or violations of these terms.
              </p>
            </>
          ),
        },
        {
          title: "Customer Responsibilities",
          content: (
            <>
              <p>As a customer using Wasla, you agree to:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Provide accurate descriptions of requested services.</li>
                <li>Provide a correct service location and contact details.</li>
                <li>Communicate respectfully with service providers.</li>
                <li>
                  Confirm the service scope, price, and timing before
                  proceeding.
                </li>
                <li>
                  Pay agreed amounts according to the displayed payment terms.
                </li>
                <li>Report suspicious, unsafe, or inappropriate behavior.</li>
              </ul>
              <p>
                You should not request illegal services or misrepresent the
                condition, location, or nature of the requested work.
              </p>
            </>
          ),
        },
        {
          title: "Service Provider Responsibilities",
          content: (
            <>
              <p>Service providers using Wasla agree to:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Provide accurate personal, professional, and business
                  information.
                </li>
                <li>
                  Submit authentic identity and verification documents when
                  requested.
                </li>
                <li>
                  Provide services within their actual qualifications and
                  capabilities.
                </li>
                <li>Display accurate service descriptions and pricing.</li>
                <li>
                  Respect agreed appointments, service requirements, and
                  customer communications.
                </li>
                <li>
                  Comply with applicable laws, licensing, and professional
                  requirements.
                </li>
                <li>
                  Keep customer information confidential and use it only for
                  legitimate service purposes.
                </li>
              </ul>
              <p>
                Verification by Wasla does not constitute a guarantee of a
                provider's qualifications, conduct, or future service quality.
              </p>
            </>
          ),
        },
        {
          title: "Services, Offers, and Requests",
          content: (
            <>
              <p>
                Wasla allows customers to discover listed services and, where
                available, negotiate prices by sending offers to service
                providers.
              </p>
              <p>
                Providers may accept, reject, or respond with a different offer.
                Customers should review the final price, scope, schedule, and
                other relevant conditions before accepting.
              </p>
              <p>
                An accepted offer may create a service request between the
                customer and provider. The parties are responsible for
                fulfilling their agreed obligations.
              </p>
              <p>
                Service availability, provider responses, and appointment times
                are not guaranteed until appropriately confirmed.
              </p>
            </>
          ),
        },
        {
          title: "Payments, Cancellations, and Refunds",
          content: (
            <>
              <p>
                Where in-platform payments are available, the applicable price,
                fees, payment method, and other charges will be presented before
                you confirm the transaction.
              </p>
              <p>
                Payments may be processed by third-party payment providers and
                may be subject to their respective terms.
              </p>
              <p>
                Cancellation, refund, and dispute procedures will be governed by
                the applicable transaction terms and published platform
                policies.
              </p>
              <p>
                Nothing in these terms removes consumer rights that cannot
                legally be excluded under applicable law.
              </p>
            </>
          ),
        },
        {
          title: "Communication, Community, and Public Reports",
          content: (
            <>
              <p>
                Wasla may provide chat, posts, comments, reviews, public damage
                reports, and map-based reporting features.
              </p>
              <p>
                You are responsible for content you publish or send. You must
                not:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Publish false, misleading, or fraudulent information.</li>
                <li>Harass, threaten, or discriminate against others.</li>
                <li>
                  Share another person's private information without
                  authorization.
                </li>
                <li>Post illegal, abusive, or infringing material.</li>
                <li>
                  Misuse chat, comments, reports, or reviews to spam or deceive
                  users.
                </li>
              </ul>
              <p>
                Public reports may be displayed on the platform's public report
                pages and map. Only submit information and images that you are
                authorized to share.
              </p>
              <p>
                By submitting content, you grant Wasla a non-exclusive,
                worldwide, royalty-free license to host, store, display,
                reproduce, and distribute that content as reasonably necessary
                to operate, maintain, and improve the platform. You retain
                ownership of your content.
              </p>
              <p>
                We may remove or restrict content that violates these terms or
                applicable law.
              </p>
            </>
          ),
        },
        {
          title: "Location Services and Safety",
          content: (
            <>
              <p>
                Certain features use location information to help customers find
                nearby professionals, submit reports, and identify service
                locations.
              </p>
              <p>
                You are responsible for checking the accuracy of location
                information before submitting requests or public reports.
              </p>
              <p>
                Wasla is not an emergency response service. If you face an
                immediate threat to health or safety, contact the appropriate
                emergency authorities.
              </p>
            </>
          ),
        },
        {
          title: "AI-Assisted Damage Reports",
          content: (
            <>
              <p>
                Wasla may provide AI-assisted analysis of uploaded images and
                descriptions to identify possible damage types and estimate
                their severity.
              </p>
              <p>
                AI-generated results are informational estimates only. They may
                be incomplete, inaccurate, or incorrect and are not a substitute
                for professional inspection, engineering assessments, or
                official decisions.
              </p>
              <p>
                You should seek an appropriately qualified professional when a
                reliable technical assessment is required.
              </p>
            </>
          ),
        },
        {
          title: "Prohibited Activities",
          content: (
            <>
              <p>You must not use Wasla to:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Commit fraud, impersonation, or other unlawful activities.
                </li>
                <li>Access accounts or data without authorization.</li>
                <li>Upload malware or attempt to disrupt the platform.</li>
                <li>
                  Scrape, copy, or exploit platform data without permission.
                </li>
                <li>Bypass security, verification, or moderation controls.</li>
                <li>Misuse personal information or location data.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Account Suspension and Termination",
          content: (
            <>
              <p>
                Wasla may suspend, restrict, or terminate an account where there
                is a reasonable basis to believe the user has violated these
                terms, endangered other users, committed fraud, or misused the
                platform.
              </p>
              <p>
                Users may request account closure through the available account
                settings or by contacting support.
              </p>
              <p>
                Account closure does not remove obligations or transaction
                records that must legally be retained.
              </p>
            </>
          ),
        },
        {
          title: "Intellectual Property",
          content: (
            <>
              <p>
                The Wasla name, branding, logos, interface, platform design,
                software, and other platform materials are owned by or licensed
                to their respective rights holders.
              </p>
              <p>
                You may not reproduce, distribute, modify, or commercially
                exploit these materials without the necessary permission.
              </p>
            </>
          ),
        },
        {
          title: "Disclaimers and Limitation of Responsibility",
          content: (
            <>
              <p>
                Wasla aims to provide a reliable platform, but we do not
                guarantee uninterrupted availability, error-free operation, or
                the accuracy of all user-generated information.
              </p>
              <p>
                Where providers independently perform services, they are
                responsible for their own work, professional conduct, and
                obligations to customers.
              </p>
              <p>
                To the extent permitted by applicable law, Wasla is not
                responsible for indirect or consequential losses arising from
                use of the platform. Nothing in this section excludes liability
                that cannot legally be excluded.
              </p>
            </>
          ),
        },
        {
          title: "Governing Law and Disputes",
          content: (
            <>
              <p>
                These terms are intended to be governed by the laws of the Arab
                Republic of Egypt, subject to mandatory legal protections and
                jurisdictional rules.
              </p>
              <p>
                We encourage users to contact Wasla support first to attempt to
                resolve complaints and disputes fairly.
              </p>
              <p>
                This does not prevent users from exercising any rights available
                through competent authorities or courts.
              </p>
            </>
          ),
        },
        {
          title: "Contact Us",
          content: (
            <>
              <p>
                For questions, complaints, or requests relating to these Terms
                and Conditions:
              </p>
              <p>Legal entity: [Full Legal Entity Name]</p>
              <p>Address: [Official Business Address]</p>
              <p>Email: [Official Support/Legal Email]</p>
            </>
          ),
        },
      ]}
    />
  );
}
