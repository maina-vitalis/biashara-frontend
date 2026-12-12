import mascots from "@/assets/mascots.webp";
import { heroActivity } from "../data/hero-content";
import { ActivityCard } from "./activity-card";

/**
 * Mascots standing in a lavender circle. Sizes are set on the wrapper; the
 * circle, image and floating cards are positioned as percentages of it, so
 * the composition scales as one piece.
 */
export function HeroIllustration() {
  return (
    <div className="relative mx-auto aspect-420/437 w-67.5 md:w-85 lg:mr-6 lg:w-90 xl:mr-8 xl:w-105">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-secondary"
      />
      <img
        src={mascots}
        alt="Biashara Softwares mascots: an orange fox and a purple fox cub in Biashara Softwares T-shirts"
        width={534}
        height={1014}
        fetchPriority="high"
        className="absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2"
      />

      {/* Decorative mock notifications: hidden from screen readers and on small phones. */}
      <div aria-hidden="true" className="hidden md:block">
        <ActivityCard
          {...heroActivity.launch}
          className="absolute top-[14%] left-[-29%] lg:top-[11%] lg:left-[-7%]"
        />
        <ActivityCard
          {...heroActivity.order}
          className="absolute top-[67%] right-[-29%] lg:top-[73%] lg:right-[-7%]"
        />
      </div>
    </div>
  );
}
