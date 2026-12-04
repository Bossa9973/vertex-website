"use client";

import { useEffect, useRef, useState } from "react";
import { WalletIcon } from "@/components/icons";
import type { ResourceItem, TopupOffer } from "@/types/nodaroo";

const TOPUP_OFFERS: TopupOffer[] = [
  {
    id: "topup-5",
    priceLabel: "$5",
    credits: 5000,
    creditsLabel: "5,000 credits",
    bonusLabel: "Base top-up",
  },
  {
    id: "topup-10",
    priceLabel: "$10",
    credits: 11000,
    creditsLabel: "11,000 credits",
    bonusLabel: "1,000 bonus",
  },
  {
    id: "topup-25",
    priceLabel: "$25",
    credits: 30000,
    creditsLabel: "30,000 credits",
    bonusLabel: "5,000 bonus",
  },
  {
    id: "topup-50",
    priceLabel: "$50",
    credits: 65000,
    creditsLabel: "65,000 credits",
    bonusLabel: "15,000 bonus",
  },
];

const RESOURCES: ResourceItem[] = [
  {
    id: "memory",
    name: "Memory",
    unitLabel: "+1 GB RAM",
    cost: 500,
    costFormatted: "500",
  },
  {
    id: "cpu",
    name: "CPU",
    unitLabel: "+50% shared CPU",
    cost: 350,
    costFormatted: "350",
  },
  {
    id: "storage",
    name: "Storage",
    unitLabel: "+10 GB disk",
    cost: 250,
    costFormatted: "250",
  },
  {
    id: "slot",
    name: "Server slot",
    unitLabel: "+1 server slot",
    cost: 600,
    costFormatted: "600",
  },
  {
    id: "port",
    name: "Extra port",
    unitLabel: "+1 port",
    cost: 250,
    costFormatted: "250",
  },
  {
    id: "ipv4",
    name: "Public IPv4",
    unitLabel: "1 VPS address",
    cost: 2500,
    costFormatted: "2,500",
  },
  {
    id: "location",
    name: "Location choice",
    unitLabel: "1 container placement",
    cost: 150,
    costFormatted: "150",
  },
];

const formatCredits = (amount: number) =>
  `${amount.toLocaleString("en-US")} cr`;

export function CreditsSection() {
  const [selectedCredits, setSelectedCredits] = useState(5000);
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(RESOURCES.map((r) => [r.id, 0])),
  );

  const spentRef = useRef<HTMLElement>(null);
  const remainingRef = useRef<HTMLElement>(null);
  const prevFormattedRef = useRef({
    spent: formatCredits(0),
    remaining: formatCredits(5000),
  });

  const total = RESOURCES.reduce(
    (sum, r) => sum + (quantities[r.id] ?? 0) * r.cost,
    0,
  );
  const left = selectedCredits - total;
  const allocation = Math.min(total / selectedCredits, 1);
  const spentText = formatCredits(total);
  const remainingText = formatCredits(Math.abs(left));

  useEffect(() => {
    const changed =
      prevFormattedRef.current.spent !== spentText ||
      prevFormattedRef.current.remaining !== remainingText;
    prevFormattedRef.current = { spent: spentText, remaining: remainingText };

    if (
      changed &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      [spentRef.current, remainingRef.current].forEach((el) => {
        if (!el) return;
        el.getAnimations().forEach((a) => a.cancel());
        el.animate(
          [
            { opacity: 0.48, transform: "translateY(5px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 280, easing: "cubic-bezier(.2,.7,.2,1)" },
        );
      });
    }
  }, [spentText, remainingText]);

  const adjustResource = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
  };

  const resetAll = () => {
    setQuantities(Object.fromEntries(RESOURCES.map((r) => [r.id, 0])));
  };

  return (
    <section id="credits" className="credits">
      <div className="shell block">
        <div className="section-intro reveal">
          <div>
            <p className="eyebrow">
              <i className="section-mark" />
              Resource store
            </p>
            <h2>
              Build your credit budget<span className="accent">.</span>
            </h2>
          </div>
          <p>
            One-time top-ups, paid by card or crypto. Choose an amount to see
            how far it goes.
          </p>
        </div>

        <div className="budget reveal">
          <div className="topups">
            <h3>Choose a top-up</h3>
            <fieldset>
              <legend className="sr">Credit top-up in US dollars</legend>
              {TOPUP_OFFERS.map((offer) => (
                <label className="offer" key={offer.id}>
                  <input
                    type="radio"
                    name="topup"
                    value={offer.credits}
                    checked={selectedCredits === offer.credits}
                    onChange={() => setSelectedCredits(offer.credits)}
                  />
                  <span className="radio" />
                  <strong>{offer.priceLabel}</strong>
                  <span className="offer-credits">
                    {offer.creditsLabel}
                    <small>{offer.bonusLabel}</small>
                  </span>
                </label>
              ))}
            </fieldset>
            <p className="payment">
              <WalletIcon />
              USD · Credit / debit card or crypto
            </p>
            <a className="btn primary" href="https://dash.vertexnodes.top">
              <WalletIcon />
              Buy credits in dashboard
            </a>
          </div>

          <div className="catalog">
            <div className="catalog-head">
              <h3>Resource calculator</h3>
              <button
                type="button"
                className="reset"
                id="reset"
                disabled={total === 0}
                onClick={resetAll}
              >
                Reset
              </button>
            </div>
            <p className="catalog-help">
              Add units to estimate your credit spend.
            </p>
            <div className="resource-list">
              {RESOURCES.map((resource) => {
                const qty = quantities[resource.id] ?? 0;
                return (
                  <div
                    className="resource"
                    data-cost={resource.cost}
                    key={resource.id}
                  >
                    <span className="resource-name">
                      {resource.name}
                      <small>{resource.unitLabel}</small>
                    </span>
                    <span className="cost">
                      {resource.costFormatted} <span>cr</span>
                    </span>
                    <div className="stepper">
                      <button
                        type="button"
                        data-change="-1"
                        aria-label={`Remove one ${resource.name}`}
                        disabled={qty === 0}
                        onClick={() => adjustResource(resource.id, -1)}
                      >
                        −
                      </button>
                      <output aria-label={`${resource.name} units`}>
                        {qty}
                      </output>
                      <button
                        type="button"
                        data-change="1"
                        aria-label={`Add one ${resource.name}`}
                        onClick={() => adjustResource(resource.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div
              className="allocation-meter"
              aria-hidden="true"
              style={{ "--allocation": allocation } as React.CSSProperties}
            >
              <span />
            </div>
            <div className="budget-summary" aria-live="polite">
              <span>
                Estimated spend{" "}
                <b id="spent" ref={spentRef}>
                  {spentText}
                </b>
              </span>
              <span id="balance-label">
                {left < 0 ? "Over budget " : "Remaining "}
                <b id="remaining" ref={remainingRef}>
                  {remainingText}
                </b>
              </span>
            </div>
          </div>
        </div>

        <p className="credit-note">
          IPv6 is free on eligible VPS nodes. A top-up of at least $5 unlocks
          VPS spec increases. Final availability and purchases are handled in
          the dashboard.
        </p>
      </div>
    </section>
  );
}
