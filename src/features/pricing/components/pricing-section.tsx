import { useState } from "react";
import { Container, SectionHeading } from "@/components/shared";
import { cn } from "@/lib/utils";
import { plans } from "../data/plans";
import type { BillingCycle } from "../types";
import { BillingToggle } from "./billing-toggle";
import { PricingCard } from "./pricing-card";

const TITLE_ID = "pricing-title";

export function PricingSection() {
  const [cycle, setCycle] = useState<BillingCycle>("one-off");

  return (
    <section
      id="pricing"
      aria-labelledby={TITLE_ID}
      className="bg-secondary py-16 md:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing for every stage"
          description="Pick a package that fits your business today. You can always grow into the next one."
          titleId={TITLE_ID}
        />

        <div className="mt-8 flex justify-center">
          <BillingToggle value={cycle} onChange={setCycle} />
        </div>

        {/* Tells screen-reader users the prices changed. */}
        <p className="sr-only" aria-live="polite">
          Showing {cycle === "monthly" ? "monthly" : "one-off"} prices
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => {
            // On tablet the last card spans both columns when it would sit alone.
            const isLoneLast =
              index === plans.length - 1 && plans.length % 2 === 1;
            return (
              <li
                key={plan.id}
                className={cn(isLoneLast && "md:col-span-2 lg:col-span-1")}
              >
                <PricingCard plan={plan} cycle={cycle} />
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
