import { Menu, X } from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { quoteCta } from "../data/nav-links";
import { useMobileMenu } from "../hooks/use-mobile-menu";
import { DesktopNav } from "./desktop-nav";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

const MOBILE_NAV_ID = "mobile-nav";

export function SiteHeader() {
  const { isOpen, toggle, close, toggleRef } = useMobileMenu();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/85">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-19">
        <Logo />
        <DesktopNav />

        <Button asChild size="lg" className="hidden lg:inline-flex">
          <a href={quoteCta.href}>{quoteCta.label}</a>
        </Button>

        <Button
          ref={toggleRef}
          type="button"
          variant="outline"
          size="icon-lg"
          className="border border-border lg:hidden"
          aria-expanded={isOpen}
          aria-controls={MOBILE_NAV_ID}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={toggle}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </Container>

      <MobileNav id={MOBILE_NAV_ID} isOpen={isOpen} onNavigate={close} />
    </header>
  );
}
