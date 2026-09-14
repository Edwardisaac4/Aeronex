import { Container } from "@/components/system/container";
import { Button } from "@/components/system/button";
import { CONTACT, COMPANY } from "@/lib/constants";

/** An empty state is an invitation to act (section 7), so this offers three real routes out. */
export default function NotFound() {
  return (
    <section className="bg-navy py-24 md:py-32">
      <Container>
        <p className="font-display text-label-caps uppercase text-accent">404</p>
        <h1 className="mt-6 font-display text-display-lg-mobile text-on-primary md:text-display-lg">
          That page is not here
        </h1>
        <p className="mt-6 max-w-xl text-body-lg text-primary-fixed-dim">
          The link may be old, or the address may have a typo in it. The six service lines and
          the quote form are both one click away.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Button href="/services">See services</Button>
          <Button
            href="/"
            variant="secondary"
            className="text-on-primary hover:bg-on-primary-fixed-variant"
          >
            Home
          </Button>
          <a
            href={CONTACT.telHref}
            className="font-display text-label-caps uppercase tabular-nums text-on-primary underline decoration-accent decoration-[1.5px] underline-offset-4"
          >
            {COMPANY.phone}
          </a>
        </div>
      </Container>
    </section>
  );
}
