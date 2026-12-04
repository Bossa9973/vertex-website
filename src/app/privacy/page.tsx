import type { Metadata } from "next";
import { PolicyLayout } from "@/components/PolicyLayout";
import type { PolicyTocItem } from "@/types/nodaroo";

export const metadata: Metadata = {
  title: "Privacy policy — Vertex",
  description:
    "How Vertex handles account information, payment records and the content you choose to host.",
  robots: { index: false },
};

const PRIVACY_TOC: PolicyTocItem[] = [
  { id: "scope", label: "Who handles your data" },
  { id: "account", label: "Sign-in and workspace" },
  { id: "payments", label: "Card, crypto and credits" },
  { id: "purpose", label: "Purposes and legal bases" },
  { id: "hosted-content", label: "Hosted files and player data" },
  { id: "cookies", label: "Cookies and connection data" },
  { id: "sharing", label: "Recipients and locations" },
  { id: "retention", label: "Retention and account closure" },
  { id: "rights", label: "Your rights and choices" },
  { id: "security", label: "Security and incidents" },
  { id: "updates", label: "Policy updates and contact" },
];

export default function PrivacyPage() {
  return (
    <PolicyLayout
      title="Privacy policy"
      intro="How Vertex handles account information, payment records and the content you choose to host."
      articleLabel="Privacy policy sections"
      toc={PRIVACY_TOC}
    >
      <section id="scope">
        <h2>Who handles your data</h2>
        <p>
          Vertex determines how account, billing, support and security
          information is used to run the hosting service. You can contact us
          directly at{" "}
          <a href="mailto:contact@vertexnodes.top">contact@vertexnodes.top</a>,
          including if you have lost access to your account.
        </p>
        <p>
          This notice covers the public Vertex website and the hosting
          workspace at dash.vertexnodes.top. Browsing hosting options on this site
          does not create a dashboard account. Selecting a dashboard link opens
          a separate service where sign-in, payment and deployment take place.
        </p>
        <p>
          If you visit a website, bot or game server hosted by a Vertex
          customer, that operator decides what it collects from you. Contact
          the operator about those records. Vertex remains responsible for the
          separate account and security information it processes for its own
          purposes.
        </p>
      </section>

      <section id="account">
        <h2>Sign-in and workspace</h2>
        <p>
          The dashboard uses Discord to sign you in. With your authorisation,
          Discord can provide your user ID, profile information and email
          address. We use these details to associate you with a workspace and
          identify you for support. Review the Discord authorisation screen for
          the permissions requested. You enter your Discord password with
          Discord.
        </p>
        <p>
          When you deploy a service, we process the server name, software or
          Linux image you select, node, network assignments, resource allocation
          and changes you make. These details enable provisioning and
          troubleshooting. Hostnames, server names and public profiles can
          identify people, so choose names suitable for the audience that can
          see them.
        </p>
        <p>
          If you contact support, we receive the information you send, such as
          account references, error messages and redacted diagnostics. If
          someone reports abuse, we may receive the reporter’s contact details
          and evidence relating to the incident. Supply only the information
          needed to explain the problem.
        </p>
      </section>

      <section id="payments">
        <h2>Card, crypto and credits</h2>
        <p>
          For top-ups, we process the order reference, amount, currency, payment
          status, credits awarded and adjustments. When you spend or gift
          credits, we need the account references, quantity, time and resulting
          ledger entries. These records connect a payment or transfer to the
          correct balance.
        </p>
        <p>
          The checkout provider receives the card and billing details you enter
          into its payment form. It may return a payment reference, method type,
          status or limited payment identifiers needed for reconciliation,
          refunds and fraud investigations. Use the payment form for card
          details and send only redacted evidence to support.
        </p>
        <p>
          A crypto payment can create a public record containing addresses,
          network, amount and transaction ID. Those details may become
          identifiable when connected to a dashboard order. We can address
          records under our control, but a public blockchain is independently
          maintained and its transaction history can persist after account
          closure. Payment providers may also process information under their
          own notices and fraud-prevention obligations.
        </p>
      </section>

      <section id="purpose">
        <h2>Purposes and legal bases</h2>
        <ul>
          <li>
            <strong>Provide the service.</strong> We use identity, workspace,
            provisioning, credit and support records to take steps you request
            before ordering and to perform the hosting agreement. Without the
            account information needed to identify a workspace, we cannot
            provide dashboard access.
          </li>
          <li>
            <strong>Protect customers and infrastructure.</strong> Connection
            addresses, login events, resource usage, technical errors and abuse
            reports may help detect compromised accounts, investigate
            disruptions and defend claims. Our legitimate interests are keeping
            systems available, protecting other customers and resolving
            disputes. We weigh these interests against the impact on
            individuals.
          </li>
          <li>
            <strong>Meet legal duties.</strong> Transaction and invoicing
            records may be required for tax and accounting. We may retain or
            disclose relevant records to respond to valid legal demands or
            satisfy applicable incident-reporting duties.
          </li>
          <li>
            <strong>Respect optional choices.</strong> Where an optional use
            requires consent, we explain the purpose and let you withdraw that
            consent. Withdrawal applies to future processing. Operational
            communications about your account, payment or security are part of
            administering the service.
          </li>
        </ul>
      </section>

      <section id="hosted-content">
        <h2>Hosted files and player data</h2>
        <p>
          Game worlds, chat logs, player identifiers, application databases,
          environment variables and uploaded files may contain personal data. As
          a hosting customer, you decide what your workload collects and how
          long it keeps it. Set suitable access controls and publish a notice
          for your players or visitors where required.
        </p>
        <p>
          When Vertex stores or runs personal data on a business customer’s
          instructions, it may act as a processor. A separate applicable
          processing agreement sets out documented instructions,
          confidentiality, authorised subprocessors, assistance and return or
          deletion of that information. Contact us to arrange the agreement
          before entrusting such workloads to the service.
        </p>
        <p>
          We may need access to the relevant parts of a service to supply
          requested support, investigate a credible incident, protect
          infrastructure or comply with law. Limit diagnostic files to the
          affected issue and remove tokens, private keys and unrelated personal
          information.
        </p>
      </section>

      <section id="cookies">
        <h2>Cookies and connection data</h2>
        <p>
          The web server delivering a page receives the connection address and
          request details needed to send the response. The dashboard uses a
          session cookie, <code>vertex_free</code>, to maintain sessions. The
          sign-in response sets it with Secure, HttpOnly and SameSite=Lax
          protections and an expiry of approximately 14 days. Sessions can end
          earlier. Settings in your browser can clear cookies, and blocking this
          cookie may prevent sign-in.
        </p>
        <p>
          Cloudflare delivers and protects the dashboard traffic and may receive
          request metadata such as network address, hostname and technical
          browser information. Discord and payment pages have their own cookies
          and notices when you visit them. Clipboard contents, local project
          files and payment credentials do not need to be provided to browse the
          public site.
        </p>
      </section>

      <section id="sharing">
        <h2>Recipients and locations</h2>
        <p>
          Recipients can include the infrastructure operators delivering network
          and compute services, Discord for authentication, the payment provider
          selected at checkout, support personnel assigned to an issue, and
          professional advisers handling a specific legal or accounting matter.
          We limit information to the purpose for which a recipient needs it. A
          competent authority may receive information where a valid legal
          obligation requires disclosure.
        </p>
        <p>
          Your chosen hosting node determines where the deployed workload runs.
          The dashboard may offer nodes in the United States and the
          Netherlands. Account records, support information and payments can be
          processed elsewhere by providers. A node choice alone does not
          establish residency for every type of account information.
        </p>
        <p>
          Where a transfer outside the European Economic Area requires
          safeguards, the appropriate basis may be an applicable adequacy
          decision or contractual safeguards such as the European Commission’s
          standard contractual clauses, together with any necessary
          supplementary measures. Contact us for the recipients, countries,
          transfer basis and available copy of safeguards relevant to your
          workspace.
        </p>
      </section>

      <section id="retention">
        <h2>Retention and account closure</h2>
        <ul>
          <li>
            <strong>Profile and workspace.</strong> We need identifying and
            provisioning records while the account or service is active. When
            you request closure, we review what can be erased and what is still
            needed to complete the request, resolve disputes or meet legal
            obligations.
          </li>
          <li>
            <strong>Hosting data.</strong> Deleting a server or closing a
            workspace can remove hosted files. Export needed content first.
            Where recovery copies exist, residual data may remain until the
            relevant backup cycle expires. Ask support about the recovery and
            deletion arrangements for your service.
          </li>
          <li>
            <strong>Payments and credit history.</strong> We keep records for
            the accounting, tax, chargeback and claims periods that apply to the
            transaction, and longer only where a specific preservation duty
            applies.
          </li>
          <li>
            <strong>Security and support.</strong> Retention depends on the time
            needed to diagnose the fault, investigate a report, prevent repeated
            abuse or resolve an active dispute. A legal hold can preserve the
            records relevant to that matter.
          </li>
        </ul>
        <p>
          Unlinking Discord does not itself request deletion of hosting or
          billing records. Contact us with your workspace reference if you want
          us to close the account and assess an erasure request.
        </p>
      </section>

      <section id="rights">
        <h2>Your rights and choices</h2>
        <p>
          Where applicable law provides them, you may request access to your
          personal data, correction of inaccurate information, deletion,
          restriction of processing, and a portable copy of information you
          provided for automated processing based on consent or contract. You
          may object to processing based on legitimate interests for reasons
          connected to your situation. You may object to direct marketing at any
          time.
        </p>
        <p>
          Send a request to{" "}
          <a href="mailto:contact@vertexnodes.top">contact@vertexnodes.top</a> or use
          dashboard support. Describe the right you want to exercise and
          identify the relevant account. We may ask for proportionate proof of
          identity before releasing or altering records. If another person holds
          a server containing your data, we can direct the request to that
          operator where appropriate.
        </p>
        <p>
          For requests covered by the GDPR, we generally respond within one
          month. If complexity or the number of requests requires an extension,
          we will explain it within the first month. If we decline all or part
          of a request, we explain the reason and your options for challenge.
          Some billing or legal records may have to be preserved.
        </p>
        <p>
          You may complain to the supervisory authority where you live, work or
          believe an infringement occurred. In Romania, the authority is
          ANSPDCP. You may also seek a judicial remedy.{" "}
          <a href="https://www.dataprotection.ro/index.jsp?lang=en&page=Plangeri_meniu">
            Romanian authority’s complaint procedure
          </a>{" "}
          ·{" "}
          <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng">
            General Data Protection Regulation
          </a>
          .
        </p>
      </section>

      <section id="security">
        <h2>Security and incidents</h2>
        <p>
          Use unique credentials for your hosted services, restrict
          administrative ports, review access tokens and maintain current
          off-service backups. Tell us promptly if you suspect account
          compromise or accidental disclosure. Include the time, affected
          service and a safe way to contact you. Never send raw secrets as
          evidence.
        </p>
        <p>
          We assess security reports and handle notifications to affected
          customers, controllers or regulators as required by applicable law. If
          you operate an application or server, you remain responsible for
          evaluating your own notice obligations to its users.
        </p>
      </section>

      <section id="updates">
        <h2>Policy updates and contact</h2>
        <p>
          We date changes to this notice and communicate material changes
          through appropriate account channels where required. Where a new
          purpose requires fresh consent, we ask for it before using the
          information that way.
        </p>
        <p>
          For privacy questions, transfer information, a processing agreement or
          an individual rights request, email{" "}
          <a href="mailto:contact@vertexnodes.top">contact@vertexnodes.top</a>. Account
          holders may also use{" "}
          <a href="https://dash.vertexnodes.top/">
            Help &amp; support in the dashboard
          </a>
          .
        </p>
      </section>
    </PolicyLayout>
  );
}
