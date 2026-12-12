import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { activeHref, navLinks, quoteCta } from "../data/nav-links";

type MobileNavProps = {
  id: string;
  isOpen: boolean;
  /** Called after a link is chosen so the menu can close. */
  onNavigate: () => void;
};

export function MobileNav({ id, isOpen, onNavigate }: MobileNavProps) {
  return (
    <nav
      id={id}
      hidden={!isOpen}
      aria-label="Main"
      className="absolute inset-x-0 top-full border-b bg-background shadow-float animate-in fade-in slide-in-from-top-2 motion-reduce:animate-none lg:hidden"
    >
      <ul className="mx-auto flex max-w-300 flex-col gap-1 px-5 pt-3 md:px-8">
        {navLinks.map((link) => {
          const isActive = link.href === activeHref;
          return (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-3 text-base font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                  isActive
                    ? "bg-secondary text-primary"
                    : "text-foreground hover:bg-secondary hover:text-primary",
                )}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
      <div className="mx-auto max-w-300 px-5 pt-3 pb-5 md:px-8">
        <Button asChild size="xl" className="w-full">
          <a href={quoteCta.href} onClick={onNavigate}>
            {quoteCta.label}
          </a>
        </Button>
      </div>
    </nav>
  );
}
