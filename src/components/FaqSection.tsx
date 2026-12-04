import Link from "next/link";
import { PlusIcon } from "@/components/icons";

export function FaqSection() {
  return (
    <section className="shell block faq" id="faq">
      <div className="reveal">
        <p className="eyebrow">
          <i className="section-mark" />
          FAQ
        </p>
        <h2>
          Good to <br />
          know<span className="accent">.</span>
        </h2>
      </div>
      <div className="questions reveal">
        <details>
          <summary>
            What can I host for free?
            <span className="roundplus">
              <PlusIcon />
            </span>
          </summary>
          <p>
            Choose a Linux VPS for control over your operating system, or run a
            supported Docker workload in Pterodactyl. Containers include
            Minecraft servers, Node.js and Python apps or bots, Bun projects,
            and Nginx sites.
          </p>
        </details>
        <details>
          <summary>
            How much compute comes with a free account?
            <span className="roundplus">
              <PlusIcon />
            </span>
          </summary>
          <p>
            The free container workspace includes 6 GB RAM, 200% shared CPU (2
            vCores), 50 GB disk, one server slot, and one extra port. Free VPS
            hosting has a separate limit of 4 GB RAM, 2 vCores, and 50 GB disk.
            A dashboard top-up of at least $5 unlocks the ability to increase
            VPS specs.
          </p>
        </details>
        <details>
          <summary>
            How do IPv4 and IPv6 work on a VPS?
            <span className="roundplus">
              <PlusIcon />
            </span>
          </summary>
          <p>
            IPv6 is free on eligible nodes. A public IPv4 address for a VPS
            costs 2,500 credits. Check the dashboard for address availability on
            your chosen node before deploying.
          </p>
        </details>
        <details>
          <summary>
            Where can I deploy my server?
            <span className="roundplus">
              <PlusIcon />
            </span>
          </summary>
          <p>
            VPS placement includes Los Angeles, Chicago, and Amsterdam, subject
            to host capacity. For containers, automatic placement is included.
            Manual location choice costs 150 credits and is consumed only after
            a successful manual deployment. Premium or locked node slots are
            purchased separately.
          </p>
        </details>
        <details>
          <summary>
            How do I add credits and assign resources?
            <span className="roundplus">
              <PlusIcon />
            </span>
          </summary>
          <p>
            Choose Buy credits in the dashboard, select a one-time USD top-up,
            and pay by credit card, debit card, or cryptocurrency. Open the
            Resource store to buy the increment you need, then assign your
            resources to a server in My servers.
          </p>
        </details>
        <details>
          <summary>
            When can I get a refund?
            <span className="roundplus">
              <PlusIcon />
            </span>
          </summary>
          <p>
            Under Nodaroo’s refund policy, refunds are available only for a
            payment made with a stolen card or an issue with your service,
            subject to rights required by law. See the{" "}
            <Link href="/terms#refunds">Terms of Service</Link> for the request
            process.
          </p>
        </details>
      </div>
    </section>
  );
}
