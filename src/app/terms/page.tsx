import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/PolicyLayout";
import type { PolicyTocItem } from "@/types/nodaroo";

export const metadata: Metadata = {
  title: "Terms of service — Vertex",
  description:
    "What you can run on Vertex, how dashboard credits work, and how to get help when something goes wrong.",
  robots: { index: false },
};

const TERMS_TOC: PolicyTocItem[] = [
  { id: "agreement", label: "Your agreement" },
  { id: "account", label: "Accounts and access" },
  { id: "hosting", label: "Hosting and allocations" },
  { id: "credits", label: "Credits and payments" },
  { id: "refunds", label: "Refunds and withdrawal" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "content", label: "Content and backups" },
  { id: "service", label: "Maintenance and suspension" },
  { id: "responsibility", label: "Responsibility and disputes" },
  { id: "contact", label: "Contact Vertex" },
];

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms of service"
      intro="What you can run on Vertex, how dashboard credits work, and how to get help when something goes wrong."
      articleLabel="Terms of service sections"
      toc={TERMS_TOC}
    >
      <section id="agreement">
        <h2>Your agreement</h2>
        <p>
          These terms cover accounts, credit top-ups, VPS hosting and Docker
          container hosting in the Vertex dashboard at{" "}
          <a href="https://dash.vertexnodes.top/">dash.vertexnodes.top</a>. Visiting
          this website lets you explore the service. You create an account,
          place orders and allocate resources in the dashboard. Check the
          amount, currency, resources and any charges shown before confirming an
          order.
        </p>
        <p>
          You must be able to enter a contract under the law that applies to
          you. If a parent or guardian needs to contract on your behalf, they
          must hold the account and take responsibility for its use. If you act
          for an organisation, you must have authority to bind it.
        </p>
        <p>
          These proposed terms apply to new dashboard agreements once adopted.
          Existing orders keep the commitments made when they were accepted,
          including any separately promised refund or service guarantee.
        </p>
      </section>

      <section id="account">
        <h2>Accounts and access</h2>
        <p>
          Use an account you control to sign in with Discord. Keep your contact
          details current and protect both the Discord account and your server
          credentials. Give each collaborator only the permissions they need.
          Review access when someone leaves your project and rotate exposed
          secrets promptly.
        </p>
        <p>
          Report suspected unauthorised access to support. We may ask for
          evidence of ownership before restoring access, moving resources or
          disclosing account details. Never send passwords, private keys,
          payment-card numbers or wallet recovery phrases in a support message.
        </p>
      </section>

      <section id="hosting">
        <h2>Hosting and allocations</h2>
        <p>
          The free container workspace includes 6 GB of memory, 200% shared CPU
          (two shared cores), 50 GB of storage, one server slot and one extra
          port. Allocate available resources among your containers through the
          dashboard. Software options include Minecraft servers, Node.js,
          Python, Nginx and Bun, managed through Pterodactyl.
        </p>
        <p>
          The free VPS allowance is 4 GB of memory, two vCores and 50 GB of
          disk. Recharging your dashboard account by at least US$5 unlocks the
          option to increase VPS specifications. IPv6 is free. A public IPv4
          address costs 2,500 credits. Actual address and node availability
          appears during deployment.
        </p>
        <p>
          Automatic container placement is included. A manual container location
          choice costs 150 credits and is consumed when the manual deployment
          succeeds. Any premium node access is priced separately. A location or
          resource shown in the store remains subject to capacity until
          deployment is confirmed.
        </p>
        <p>
          A VPS customer administers the guest operating system, SSH access,
          firewall and applications. Container customers administer their server
          files, plugins, game settings and application dependencies. Apply
          updates, use supported software, and keep off-service copies of
          important data.
        </p>
      </section>

      <section id="credits">
        <h2>Credits and payments</h2>
        <p>
          Credits are prepaid units for hosting resources. Top-ups are one-time
          purchases. US$5 buys 5,000 credits, US$10 buys 11,000, US$25 buys
          30,000, and US$50 buys 65,000. The total shown includes any bonus
          credits. Review the final payable amount, any taxes, payment method
          and any provider fees before authorising payment.
        </p>
        <p>
          The resource store sells additional workspace memory, CPU, storage,
          server slots and ports. Select the quantity, review the credit cost,
          and assign the purchased resources to a server. Bonus or gifted
          credits have no independent cash-redemption value. Only use gifting or
          transfer features the dashboard offers.
        </p>
        <p>
          Use your own card or a card you have permission to use. For
          cryptocurrency, follow the checkout’s network, destination, amount and
          quote expiry. Keep the transaction reference. Contact support if a
          transfer is late, short or sent incorrectly, since the public network
          may prevent recovery. A blockchain payment retains any applicable
          consumer remedies.
        </p>
        <p>
          Report a missing top-up, unexpected debit or duplicate charge with the
          order reference. We check the payment and credit ledger before
          correcting the balance. If a payment is reversed, we may reconcile the
          associated credits and review affected allocations. You may challenge
          an error with support or your payment provider.
        </p>
      </section>

      <section id="refunds">
        <h2>Refunds and withdrawal</h2>
        <p>
          <strong>Our voluntary refund policy covers only two situations.</strong>{" "}
          We give refunds when a stolen card was used for the purchase, or when
          there was an issue with your Vertex service. An unused balance or
          change of mind alone does not qualify under this voluntary policy.
          Mandatory legal rights and any guarantee already attached to your
          order still apply.
        </p>
        <p>
          For a stolen card, contact the card issuer promptly. The cardholder
          can contact Vertex directly even without dashboard access. Supply the
          date, amount and a transaction reference or a redacted statement. For
          a service issue, describe the affected server or top-up, when the
          problem occurred, and what failed. We investigate and explain the
          refund for the affected purchase, including how its credits and
          resources will be adjusted.
        </p>
        <p>
          Use dashboard Help &amp; support or email{" "}
          <a href="mailto:support@vertexnodes.top">support@vertexnodes.top</a>. We
          return approved card refunds to the original payment method where
          possible. For a crypto payment, we confirm the return method and
          valuation with you through support. Bank posting times and blockchain
          confirmations can vary.
        </p>
        <p>
          Where EU distance-contract rules apply, consumers generally have 14
          days from conclusion of a service contract to withdraw without giving
          a reason. Send us an unambiguous statement before the deadline.
          Include your name, contact details, order reference and order date. A
          request to begin service early may result in a proportionate charge
          for what was supplied, where the law allows and the required
          information and express request were obtained. For a paid service,
          loss of the withdrawal right on full performance requires the prior
          express consent and acknowledgement required by law.
        </p>
        <p>
          For a valid statutory withdrawal, reimbursement is due within the
          applicable legal period, generally 14 days from notice, by the
          original payment method unless you expressly agree to another method,
          without a reimbursement fee. Mandatory remedies for a service that
          fails to conform may include correction, a price reduction or
          termination and reimbursement.{" "}
          <a href="https://europa.eu/youreurope/citizens/consumers/shopping/guarantees-returns/index_en.htm">
            EU consumer guidance
          </a>
          .
        </p>
      </section>

      <section id="acceptable-use">
        <h2>Acceptable use</h2>
        <p>
          You are responsible for the content you upload, the workloads you run,
          and the access you grant. Use software, media, game assets and plugins
          you have the right to host. Respect privacy, licensing restrictions
          and the rules of any third-party API or game you connect.
        </p>
        <ul>
          <li>
            Do not distribute unlawful material, material depicting child sexual
            abuse, non-consensual intimate content, or credible threats. Do not
            publish another person’s private information without a lawful basis.
          </li>
          <li>
            Do not use the service for phishing, malware distribution, stolen
            credentials, payment fraud, unsolicited bulk messages, or
            harassment.
          </li>
          <li>
            Do not attack other systems, disrupt networks or bypass tenant
            isolation. Security testing requires the target owner’s permission
            and must stay within its authorised scope.
          </li>
          <li>
            Do not evade resource limits, create accounts to multiply free
            quotas, manipulate balances or referral rewards, or run workloads
            intended to exhaust shared resources. Use only assigned addresses
            and ports.
          </li>
        </ul>
        <p>
          Send abuse reports to{" "}
          <a href="mailto:abuse@vertexnodes.top">abuse@vertexnodes.top</a> with the
          affected address or URL, timestamp with time zone, and a description
          of the harm. Include evidence you can safely share. Affected customers
          can ask support to review a restriction and supply relevant context.
        </p>
      </section>

      <section id="content">
        <h2>Content and backups</h2>
        <p>
          You retain rights in your worlds, code, configurations and other
          content. You give Vertex the limited permission needed to store,
          transmit, run, secure and support the workload you requested. If you
          host personal information about others, provide appropriate notices
          and establish a lawful basis. Arrange any required data-processing
          agreement with us before uploading the data.
        </p>
        <p>
          Maintain independent, tested backups. Export anything you need before
          a reinstall, migration, deletion or account closure. A panel feature
          or copy on the same host does not establish a recovery commitment.
          Check the terms attached to your service for any specific backup
          frequency, retention or restore commitment.
        </p>
      </section>

      <section id="service">
        <h2>Maintenance and suspension</h2>
        <p>
          We may maintain nodes, replace hardware or move workloads to address
          faults or security risks. Where reasonably practicable, we give
          advance notice of planned work affecting availability. Service levels
          and response times are governed by any specific commitment in your
          accepted order.
        </p>
        <p>
          We may restrict the affected workload or account to contain abuse,
          investigate an unauthorised payment, address a material breach or
          comply with a lawful order. We aim to use measures proportionate to
          the problem. Where safe and permitted, we explain the reason and how
          to request restoration. Active threats may require immediate action.
        </p>
        <p>
          You may stop using the service and request account closure through
          support. Before closure, export your content and resolve any pending
          billing question. Serious or repeated breaches can lead to
          termination. Where applicable law requires access to retrieve data
          after termination, contact support to arrange it. Financial and
          dispute records can have a different retention period from server
          files.
        </p>
      </section>

      <section id="responsibility">
        <h2>Responsibility and disputes</h2>
        <p>
          We are responsible for the hosting service we agree to provide. You
          are responsible for choices within your control, including software
          configuration, resources allocated and people authorised to access
          your account. Applicable law determines responsibility for loss. These
          terms preserve liability and consumer protections that the law makes
          mandatory.
        </p>
        <p>
          Send a complaint with the relevant order or server reference, what
          happened and the outcome you seek. Consumers retain access to courts
          and to mandatory protections in their place of residence where
          applicable. Romanian consumers can also consult the{" "}
          <a href="https://anpc.ro/sal/">
            ANPC alternative dispute resolution service
          </a>
          .
        </p>
        <p>
          We date material revisions and provide notice where required. Existing
          paid commitments remain enforceable, and we obtain agreement to
          changes where the law requires it.
        </p>
      </section>

      <section id="contact">
        <h2>Contact Vertex</h2>
        <p>
          For billing, refunds or service issues, use{" "}
          <a href="https://dash.vertexnodes.top/">
            Help &amp; support in the dashboard
          </a>{" "}
          or <a href="mailto:support@vertexnodes.top">support@vertexnodes.top</a>. For
          general correspondence and privacy, email{" "}
          <a href="mailto:contact@vertexnodes.top">contact@vertexnodes.top</a>. Our{" "}
          <Link href="/privacy">privacy policy</Link> explains how we handle
          your information.
        </p>
      </section>
    </PolicyLayout>
  );
}
