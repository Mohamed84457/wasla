
import LegalPageLayout from "@/app/components/Ui/legal/legalPageLayout";

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="Your privacy matters to us. This policy explains what information Wasla collects, how we use it, how it is protected and shared, and how you can exercise your privacy rights."
      sections={[
        {
          title: "1. Introduction",
          content: (
            <>
              <p>
                This Privacy Policy explains how Wasla ("we", "our", or "us")
                collects, uses, stores, processes, and shares personal
                information when you access or use our website, platform,
                applications, and related services.
              </p>
              <p>
                Wasla is operated by computers and informatics faculty, located at
                Tanta, Egypt.
              </p>
              <p>
                Wasla is a service marketplace that connects customers with
                independent service providers and offers features such as
                professional discovery, service requests, communication,
                public reporting, and AI-assisted damage analysis.
              </p>
              <p>
                By creating an account or using our services, you acknowledge
                that you have been informed about the practices described in
                this policy. Where consent is required by applicable law, we
                will request it separately through an appropriate mechanism.
              </p>
              <p>
                This policy should be read together with our Terms of Service
                and any additional notices presented when using specific
                features.
              </p>
            </>
          ),
        },
        {
          title: "2. Information We Collect",
          content: (
            <>
              <p>
                We collect information that you provide directly, information
                generated through your use of Wasla, and certain technical
                information necessary to operate and secure the platform.
                Depending on the features you use, this may include:
              </p>

              <h3 className="font-semibold text-primary-text">
                A. Account and Contact Information
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Full name.</li>
                <li>Email address.</li>
                <li>Phone number.</li>
                <li>Account credentials and authentication information.</li>
                <li>Account type, roles, and profile information.</li>
                <li>Account creation date and verification status.</li>
                <li>Profile photographs and other voluntarily submitted details.</li>
              </ul>

              <h3 className="font-semibold text-primary-text">
                B. Professional and Provider Information
              </h3>
              <p>
                Individuals applying to become service providers may be asked
                to submit additional information, including:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Professional category and areas of expertise.</li>
                <li>Years of professional experience.</li>
                <li>Biography and professional description.</li>
                <li>Identity document details and images, where required.</li>
                <li>Professional photographs and supporting documents.</li>
                <li>Availability and service coverage information.</li>
                <li>Application status and verification records.</li>
              </ul>

              <h3 className="font-semibold text-primary-text">
                C. Location Information
              </h3>
              <p>
                Depending on your permissions and the features you use, we may
                collect or process:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Latitude and longitude coordinates.</li>
                <li>City, district, and approximate geographic location.</li>
                <li>Customer-provided service addresses.</li>
                <li>Locations associated with public reports.</li>
                <li>Service provider coverage areas.</li>
              </ul>
              <p>
                Location information may be obtained through device or browser
                permissions or entered manually by you.
              </p>

              <h3 className="font-semibold text-primary-text">
                D. Service and Transaction Information
              </h3>
              <ul className="list-disc space-y-2 pl-6">
                <li>Services you browse, request, offer, or provide.</li>
                <li>Service descriptions and request details.</li>
                <li>Offers, negotiated prices, and accepted prices.</li>
                <li>Appointments, schedules, and service request statuses.</li>
                <li>Transaction references, amounts, and payment statuses.</li>
                <li>Reviews, ratings, cancellations, and disputes.</li>
                <li>Customer support and service-related records.</li>
              </ul>

              <h3 className="font-semibold text-primary-text">
                E. Communication and Community Information
              </h3>
              <p>
                When you use Wasla's communication and community features, we
                may process:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Chat messages and conversation records.</li>
                <li>Message attachments and shared files.</li>
                <li>Community posts and comments.</li>
                <li>Reviews and user-submitted feedback.</li>
                <li>Notification preferences and notification records.</li>
              </ul>

              <h3 className="font-semibold text-primary-text">
                F. Public Reports and Uploaded Media
              </h3>
              <p>
                When you submit public damage reports or other reports, we may
                collect:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Report descriptions and classifications.</li>
                <li>Uploaded photographs and supporting evidence.</li>
                <li>Report coordinates and geographic information.</li>
                <li>Submission dates and timestamps.</li>
                <li>Report status, severity, and related records.</li>
                <li>Votes, comments, and other report interactions.</li>
              </ul>

              <h3 className="font-semibold text-primary-text">
                G. AI Analysis Information
              </h3>
              <p>
                When you use AI-assisted features, we may process submitted
                images, descriptions, analysis results, damage classifications,
                estimated severity levels, confidence scores, and related
                technical information.
              </p>

              <h3 className="font-semibold text-primary-text">
                H. Technical and Usage Information
              </h3>
              <p>
                We may collect technical information necessary for platform
                functionality, security, and troubleshooting, including:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>IP addresses and access logs.</li>
                <li>Browser type, operating system, and device information.</li>
                <li>Authentication and session information.</li>
                <li>Platform activity and error logs.</li>
                <li>Cookies, local storage, and similar technologies where used.</li>
              </ul>
            </>
          ),
        },
        {
          title: "3. How We Use Your Information",
          content: (
            <>
              <p>
                We use personal information for specific purposes related to
                providing, maintaining, and improving Wasla, including:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Creating, managing, and maintaining user accounts.</li>
                <li>Authenticating users and protecting account security.</li>
                <li>Verifying service provider applications and identities.</li>
                <li>Connecting customers with relevant service providers.</li>
                <li>Displaying services and nearby professionals.</li>
                <li>Managing service requests, offers, and appointments.</li>
                <li>Facilitating communication between users.</li>
                <li>Processing transactions and maintaining payment records.</li>
                <li>Publishing and managing public reports.</li>
                <li>Generating AI-assisted damage analysis.</li>
                <li>Managing reviews, ratings, and community interactions.</li>
                <li>Sending service-related notifications and updates.</li>
                <li>Responding to support requests and resolving disputes.</li>
                <li>Detecting fraud, abuse, and unauthorized activities.</li>
                <li>Monitoring platform performance and fixing technical issues.</li>
                <li>Meeting applicable legal and regulatory obligations.</li>
              </ul>
              <p>
                We do not intentionally use personal information for purposes
                unrelated to those disclosed to you without obtaining the
                required consent or identifying another lawful basis where
                permitted by applicable law.
              </p>
            </>
          ),
        },
        {
          title: "4. Legal Basis for Processing",
          content: (
            <>
              <p>
                We process personal information only where an applicable legal
                basis permits us to do so. Depending on the processing activity
                and applicable law, these bases may include:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Your consent, where consent is required or relied upon.
                </li>
                <li>
                  Providing services, features, or transactions that you
                  request.
                </li>
                <li>
                  Complying with legal and regulatory obligations.
                </li>
                <li>
                  Protecting the security, rights, and legitimate interests of
                  users and Wasla, where permitted by law.
                </li>
                <li>
                  Other lawful grounds recognized by applicable legislation.
                </li>
              </ul>
              <p>
                Where processing relies on consent, you may withdraw that
                consent subject to applicable legal requirements. Withdrawal
                does not affect the lawfulness of processing carried out before
                the withdrawal.
              </p>
              <p>
                We will provide additional information or request separate
                consent when required for specific processing activities,
                including activities involving sensitive personal information.
              </p>
            </>
          ),
        },
        {
          title: "5. Location Information and Permissions",
          content: (
            <>
              <p>
                Location information helps Wasla provide location-based
                functionality, including nearby professional discovery,
                service requests, provider coverage, and public reporting.
              </p>
              <p>
                Your browser or device may ask for permission before sharing
                your current location. You can manage or revoke this permission
                through your device or browser settings.
              </p>
              <p>
                Where supported, you may manually enter a service location
                instead of using your device's current location.
              </p>
              <p>
                Location information may be shared with a selected service
                provider when necessary to fulfill a service request. We do not
                intend to display your private residential address publicly
                merely because you use location-based features.
              </p>
              <p>
                The location information included in a public report may be
                visible to other users as described in the Public Reports
                section of this policy.
              </p>
            </>
          ),
        },
        {
          title: "6. Public Reports and User-Generated Content",
          content: (
            <>
              <p>
                Wasla allows users to submit public reports concerning damage,
                infrastructure issues, and other community-related matters.
              </p>
              <p>
                Public reports are different from private service requests and
                account information. Depending on the feature and publication
                settings, published reports may be visible to other Wasla users
                or publicly accessible through the platform and its map.
              </p>
              <p>
                Information that may be displayed includes report descriptions,
                uploaded photographs, report categories, severity information,
                report status, and geographic location.
              </p>
              <p>
                Do not include passwords, identity documents, private contact
                details, personal residential addresses, or other confidential
                information in content intended for public display.
              </p>
              <p>
                You are responsible for ensuring that you have the necessary
                rights and permissions to submit photographs, documents, and
                other materials.
              </p>
              <p>
                We may review, moderate, restrict, or remove content that
                violates our Terms of Service, applicable law, or platform
                safety requirements.
              </p>
              <p>
                Public content may have been viewed, copied, or shared by other
                users before removal. We cannot guarantee the deletion of
                independent copies made by third parties.
              </p>
            </>
          ),
        },
        {
          title: "7. AI-Assisted Damage Analysis",
          content: (
            <>
              <p>
                Wasla may provide AI-assisted functionality to analyze
                photographs and descriptions submitted with damage reports.
              </p>
              <p>
                Submitted information may be processed by Wasla's backend
                systems and integrated AI service providers to generate
                estimated information such as:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Potential damage type.</li>
                <li>Estimated severity level.</li>
                <li>AI confidence scores.</li>
                <li>Explanations and analysis summaries.</li>
              </ul>
              <p>
                Depending on the AI services integrated into Wasla, relevant
                images and descriptions may be transmitted to external AI
                providers for processing. Such processing is subject to the
                applicable provider arrangements and legal requirements.
              </p>
              <p>
                We do not intentionally submit provider identity verification
                documents to damage-analysis systems. Identity documents are
                handled for their disclosed verification and security purposes.
              </p>
              <p>
                AI-generated results are estimates and may contain errors,
                omissions, or inaccurate classifications. They are provided
                for informational purposes only and must not be treated as
                professional engineering inspections, safety certifications,
                or official decisions.
              </p>
              <p>
                Users should seek qualified professional assessment when a
                situation requires technical expertise or safety evaluation.
              </p>
            </>
          ),
        },
        {
          title: "8. Provider Identity Verification",
          content: (
            <>
              <p>
                Service providers may be required to submit identity documents
                and related information to verify their identity and assess
                their eligibility to provide services through Wasla.
              </p>
              <p>
                This information may be used for:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Verifying the identity of service providers.</li>
                <li>Reviewing provider registration applications.</li>
                <li>Preventing fraudulent or unauthorized accounts.</li>
                <li>Maintaining platform safety and trust.</li>
                <li>Meeting applicable legal requirements.</li>
              </ul>
              <p>
                Identity verification information is not intended for public
                display and should not be shared with customers or other
                providers unless a specific legal requirement or valid
                authorization permits such disclosure.
              </p>
              <p>
                Access to identity documents should be restricted to
                appropriately authorized personnel and systems. We apply
                appropriate security measures designed to protect these
                documents against unauthorized access, disclosure, alteration,
                or loss.
              </p>
              <p>
                Identity documents may be retained for the period necessary to
                complete verification, maintain security, resolve relevant
                disputes, and satisfy applicable legal obligations.
              </p>
              <p>
                If a provider application is rejected or an account is closed,
                relevant verification records will be reviewed for deletion or
                continued retention according to applicable legal requirements.
              </p>
            </>
          ),
        },
        {
          title: "9. When We Share Information",
          content: (
            <>
              <p>
                We may share relevant personal information with the following
                categories of recipients when necessary for the purposes
                described in this policy and where permitted by applicable law.
              </p>

              <h3 className="font-semibold text-primary-text">
                A. Customers and Service Providers
              </h3>
              <p>
                When a customer requests a service, relevant information may be
                shared with the selected provider to enable communication,
                scheduling, and completion of the requested service.
              </p>
              <p>
                Similarly, customers may receive relevant provider profile and
                professional information to evaluate and select a service
                provider.
              </p>

              <h3 className="font-semibold text-primary-text">
                B. Authorized Wasla Personnel
              </h3>
              <p>
                Authorized administrators and support personnel may access
                relevant information when necessary to review provider
                applications, manage reports, resolve disputes, provide
                support, or maintain platform security.
              </p>

              <h3 className="font-semibold text-primary-text">
                C. Technology and Infrastructure Providers
              </h3>
              <p>
                We may use third-party companies to provide hosting,
                infrastructure, storage, authentication, email delivery,
                mapping, communication, analytics, and other technical
                services.
              </p>
              <p>
                These providers may process personal information on our behalf
                where necessary to provide their contracted services and
                subject to applicable legal and contractual safeguards.
              </p>

              <h3 className="font-semibold text-primary-text">
                D. AI Service Providers
              </h3>
              <p>
                Relevant images, descriptions, or other information may be
                shared with integrated AI providers when you request
                AI-assisted functionality.
              </p>

              <h3 className="font-semibold text-primary-text">
                E. Payment Processors
              </h3>
              <p>
                Where payment functionality is available, relevant transaction
                information may be shared with payment processors to authorize,
                process, verify, or refund transactions.
              </p>

              <h3 className="font-semibold text-primary-text">
                F. Legal and Regulatory Authorities
              </h3>
              <p>
                We may disclose information when required by applicable law,
                valid legal requests, regulatory requirements, or when
                necessary to protect the rights, safety, and security of users
                and Wasla, as permitted by law.
              </p>

              <p>
                We do not sell personal information as a standalone commercial
                product. We also do not make private account information
                publicly available merely because you register for an account.
              </p>
            </>
          ),
        },
        {
          title: "10. Payments and Financial Information",
          content: (
            <>
              <p>
                Where payment functionality is available, transactions may be
                processed through third-party payment providers or financial
                service partners.
              </p>
              <p>
                Depending on the payment integration, Wasla may receive or
                maintain information such as:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Transaction references and identifiers.</li>
                <li>Payment amounts and currencies.</li>
                <li>Payment confirmation and transaction status.</li>
                <li>Refund and cancellation records.</li>
              </ul>
              <p>
                Payment card details and other sensitive payment credentials
                should be handled by the applicable payment processor according
                to its security and privacy practices.
              </p>
              <p>
                The exact financial information processed by Wasla depends on
                the payment methods and integrations available at the time of
                your transaction.
              </p>
            </>
          ),
        },
        {
          title: "11. Data Retention",
          content: (
            <>
              <p>
                We retain personal information only for as long as necessary
                to fulfill the purposes for which it was collected, subject to
                applicable legal and regulatory requirements.
              </p>
              <p>
                Retention periods depend on the nature of the information and
                may consider:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Account information: while the account is active and for any
                  additional period required by law or necessary to resolve
                  relevant matters.
                </li>
                <li>
                  Identity documents: for the period necessary for verification,
                  security, and applicable record-keeping obligations.
                </li>
                <li>
                  Chat messages: for communication, service history, security,
                  and dispute-related requirements.
                </li>
                <li>
                  Service requests and transaction records: for operational,
                  financial, dispute-resolution, and legal purposes.
                </li>
                <li>
                  Public reports: while publication remains necessary and
                  subject to moderation, removal, and applicable record
                  retention requirements.
                </li>
                <li>
                  Technical logs: for security monitoring, troubleshooting,
                  and platform maintenance.
                </li>
              </ul>
              <p>
                When information is no longer necessary, we will take
                appropriate steps to delete, anonymize, or securely dispose of
                it where legally permitted.
              </p>
              <p>
                Certain information may need to be retained after an account is
                deleted where required by law, necessary to establish or defend
                legal claims, or needed for legitimate security and record
                keeping purposes.
              </p>
              <p>
                Our retention practices should be reviewed periodically to
                ensure that information is not kept longer than necessary.
              </p>
            </>
          ),
        },
        {
          title: "12. Information Security",
          content: (
            <>
              <p>
                We use appropriate technical and organizational safeguards
                designed to protect personal information against unauthorized
                access, loss, alteration, disclosure, destruction, and misuse.
              </p>
              <p>
                Depending on the information and processing activity, security
                measures may include:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Authentication and access control mechanisms.</li>
                <li>Restricted access to sensitive information.</li>
                <li>Secure communication and transmission mechanisms.</li>
                <li>Encryption where implemented and appropriate.</li>
                <li>Secure storage and infrastructure practices.</li>
                <li>Monitoring and security logging.</li>
                <li>Backup and recovery procedures.</li>
                <li>Administrative and technical safeguards.</li>
              </ul>
              <p>
                Access to personal information should be limited to individuals
                and service providers who need it for authorized purposes.
              </p>
              <p>
                Although we take reasonable measures to protect information,
                no internet-based service or electronic storage system can
                guarantee absolute security.
              </p>
              <p>
                You should protect your password, avoid sharing verification
                codes, and contact us if you suspect unauthorized access to
                your account.
              </p>
            </>
          ),
        },
        {
          title: "13. Data Breaches and Security Incidents",
          content: (
            <>
              <p>
                If we become aware of a security incident involving personal
                information, we will take appropriate steps to investigate,
                contain, and address the incident.
              </p>
              <p>
                Depending on the nature and severity of the incident, our
                response may include:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Investigating the incident and assessing its impact.</li>
                <li>Taking measures to prevent further unauthorized access.</li>
                <li>Restoring affected systems where necessary.</li>
                <li>
                  Notifying relevant authorities and affected individuals
                  where required by applicable law.
                </li>
                <li>Taking corrective measures to reduce future risks.</li>
              </ul>
              <p>
                Notifications will be provided in accordance with applicable
                legal requirements and regulatory timelines.
              </p>
            </>
          ),
        },
        {
          title: "14. Your Privacy Rights",
          content: (
            <>
              <p>
                Subject to applicable law and its conditions, you may have
                rights concerning your personal information, including the
                right to:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Be informed about the processing of your information.</li>
                <li>Request access to your personal information.</li>
                <li>Request correction or updating of inaccurate information.</li>
                <li>Request deletion of information where legally permitted.</li>
                <li>Withdraw consent where processing relies on consent.</li>
                <li>
                  Request restriction of certain processing activities where
                  available.
                </li>
                <li>
                  Object to certain processing activities where applicable.
                </li>
                <li>
                  Exercise any additional rights provided by applicable law.
                </li>
              </ul>
              <p>
                To exercise a privacy right, contact us using the details
                provided in the Contact Information section.
              </p>
              <p>
                We may ask you to verify your identity before responding to
                certain requests to protect your account and personal
                information.
              </p>
              <p>
                We will review and respond to requests in accordance with
                applicable legal requirements. Some information may be retained
                where a lawful retention obligation or exception applies.
              </p>
            </>
          ),
        },
        {
          title: "15. Account Deletion",
          content: (
            <>
              <p>
                You may request deletion of your Wasla account through
                available account settings or by contacting our privacy
                support team.
              </p>
              <p>
                After receiving a verified request, we will review and process
                it in accordance with applicable legal requirements and our
                data retention obligations.
              </p>
              <p>
                Account deletion may result in the loss of access to services,
                profile information, communication history, and other
                account-related features.
              </p>
              <p>
                Deleting an account does not necessarily mean that every
                associated record will be immediately deleted. Certain
                information may be retained where required by law, necessary
                for financial records, dispute resolution, security
                investigations, or the establishment or defense of legal
                claims.
              </p>
              <p>
                Where information must be retained, we will limit its use to
                the applicable retention purpose.
              </p>
              <p>
                Public content previously viewed, copied, or independently
                shared by other users may continue to exist outside our
                control.
              </p>
            </>
          ),
        },
        {
          title: "16. Cookies and Similar Technologies",
          content: (
            <>
              <p>
                Wasla may use cookies, local storage, and similar technologies
                to support platform functionality and improve your experience.
              </p>
              <p>
                These technologies may be used for:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Authentication and session management.</li>
                <li>Maintaining account security.</li>
                <li>Remembering language and appearance preferences.</li>
                <li>Supporting essential platform functionality.</li>
                <li>Performance monitoring and troubleshooting where used.</li>
              </ul>
              <p>
                You can manage certain cookies and storage technologies through
                your browser settings. Disabling technologies required for
                authentication or essential functionality may affect your
                ability to use some platform features.
              </p>
              <p>
                Where applicable law requires consent for non-essential
                technologies, we will request the necessary consent.
              </p>
            </>
          ),
        },
        {
          title: "17. International Data Transfers",
          content: (
            <>
              <p>
                Wasla may use hosting providers, infrastructure services, AI
                providers, or other technology partners that operate outside
                Egypt.
              </p>
              <p>
                As a result, personal information may be processed or stored
                in countries other than the country in which you are located.
              </p>
              <p>
                International transfers will be handled subject to applicable
                data protection requirements, including any required approvals,
                licenses, permits, consent, and appropriate safeguards.
              </p>
              <p>
                We will take reasonable steps to ensure that information
                transferred to third parties receives appropriate protection
                consistent with applicable legal requirements.
              </p>
            </>
          ),
        },
        {
          title: "18. Third-Party Services and External Links",
          content: (
            <>
              <p>
                Wasla may integrate with external websites, applications,
                mapping services, authentication providers, payment processors,
                communication platforms, hosting providers, and AI services.
              </p>
              <p>
                When you interact with these third-party services, your
                information may be processed under their own privacy policies
                and terms.
              </p>
              <p>
                We do not control the independent privacy practices of
                third-party services. We encourage you to review their privacy
                notices before providing information directly to them.
              </p>
              <p>
                The presence of an external link or integration does not
                necessarily mean that Wasla operates or controls that service.
              </p>
            </>
          ),
        },
        {
          title: "19. Children's Privacy",
          content: (
            <>
              <p>
                Wasla is not intended to be used by children in circumstances
                where they are not legally permitted to create an account or
                use the relevant services.
              </p>
              <p>
                We do not knowingly collect or process children's personal
                information in violation of applicable laws and requirements.
              </p>
              <p>
                Where parental or guardian authorization is legally required,
                we will follow the applicable requirements before collecting
                or processing such information.
              </p>
              <p>
                If you believe that a child has provided personal information
                improperly, please contact us so that we can review the matter
                and take appropriate action.
              </p>
            </>
          ),
        },
        {
          title: "20. Changes to This Privacy Policy",
          content: (
            <>
              <p>
                We may update this Privacy Policy to reflect changes in our
                services, technology, data processing practices, or applicable
                legal requirements.
              </p>
              <p>
                Updated versions will be published on this page with a revised
                effective or last-updated date.
              </p>
              <p>
                Where a change materially affects how we process personal
                information, we may provide additional notice or request
                consent where required by applicable law.
              </p>
              <p>
                We encourage you to review this policy periodically to remain
                informed about our privacy practices.
              </p>
            </>
          ),
        },
        {
          title: "21. Applicable Law and Data Protection",
          content: (
            <>
              <p>
                Wasla operates in Egypt and aims to handle personal information
                in accordance with applicable data protection and privacy
                legislation.
              </p>
              <p>
                This includes the Egyptian Personal Data Protection Law
                No. 151 of 2020 and its applicable Executive Regulations,
                including Ministerial Decree No. 816 of 2025, as amended or
                supplemented from time to time.
              </p>
              <p>
                We will take the steps required by applicable law concerning
                personal data processing, security, data subject rights,
                regulatory requirements, and international transfers.
              </p>
              <p>
                Nothing in this policy limits any mandatory rights or
                protections granted to individuals under applicable law.
              </p>
            </>
          ),
        },
        {
          title: "22. Contact and Privacy Requests",
          content: (
            <>
              <p>
                If you have questions, concerns, complaints, or requests
                regarding this Privacy Policy or the processing of your
                personal information, you can contact us using the details
                below:
              </p>
              <p>
                Organization: [Full Legal Entity Name]
              </p>
              <p>
                Platform: Wasla
              </p>
              <p>
                Address: [Official Business Address, Egypt]
              </p>
              <p>
                Privacy Contact: mohamedeldamaty111@gmail.com {/*Privacy Contact Email*/}
              </p>
              <p>
                Data Protection Officer: [DPO Contact Information, if
                applicable]
              </p>
              <p>
                Please provide enough information for us to identify your
                account and understand your request. Do not send passwords,
                OTP codes, or unnecessary identity documents through ordinary
                email.
              </p>
              <p>
                We will review privacy requests and respond in accordance with
                applicable legal requirements.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
