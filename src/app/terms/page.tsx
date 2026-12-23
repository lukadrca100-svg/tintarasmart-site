import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { business } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms for using the ${business.name} website and text messaging program.`,
};

const LAST_UPDATED = "December 23, 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-12 first:mt-0">
      <h2 className="font-display text-2xl text-foreground">{title}</h2>
      <div className="mt-4 space-y-4 text-[0.95rem] leading-relaxed text-muted">{children}</div>
    </div>
  );
}

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-40 pb-28 lg:pt-48 lg:pb-36">
        <Container className="max-w-3xl">
          <div className="kicker">Legal</div>
          <h1 className="mt-5 font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl">Terms &amp; Conditions</h1>
          <p className="mt-4 text-sm text-muted-dim">Last updated: {LAST_UPDATED}</p>

          <div className="mt-12">
            <Section title="About these terms">
              <p>
                These terms apply to your use of tintarasmart.com and to text messages you receive from Tintara Smart
                LLC (&ldquo;Tintara Smart&rdquo;, &ldquo;we&rdquo;). By using the website or opting in to texts, you
                agree to these terms.
              </p>
            </Section>

            <Section title="Quotes and pricing">
              <p>
                Prices shown on the website, such as &ldquo;from $43 per square foot&rdquo;, are starting prices. Your
                final price depends on your glass sizes, wiring and installation details, and is confirmed in a written
                quote before any work begins. Requesting a price or booking a call does not create any obligation to buy.
              </p>
            </Section>

            <Section title="SMS / text messaging program">
              <p>
                <strong className="text-foreground">Program:</strong> If you check the SMS consent box on our website
                form, Tintara Smart LLC will text you about your request, including a link to book your price call,
                appointment confirmations and reminders, answers to your questions, occasional follow-ups about the same
                request, and occasional promotional offers.
              </p>
              <p>
                <strong className="text-foreground">Frequency:</strong> Message frequency varies, usually up to 5
                messages per request.
              </p>
              <p>
                <strong className="text-foreground">Cost:</strong> Message and data rates may apply, depending on your
                mobile plan.
              </p>
              <p>
                <strong className="text-foreground">Opt out:</strong> Reply STOP to any message to stop receiving texts.
                You will get one final message confirming you are unsubscribed. Reply HELP for help, or contact us at{" "}
                {business.phone} or {business.email}.
              </p>
              <p>
                <strong className="text-foreground">Age:</strong> You must be 18 or older to sign up for text messages.
              </p>
              <p>
                <strong className="text-foreground">Consent:</strong> Agreeing to receive texts is not a condition of
                any purchase. Carriers are not liable for delayed or undelivered messages.
              </p>
              <p>
                <strong className="text-foreground">Privacy:</strong> We do not sell or share your mobile number or SMS
                consent with third parties for marketing. See our{" "}
                <a href="/privacy-policy" className="underline">
                  Privacy Policy
                </a>
                .
              </p>
            </Section>

            <Section title="Website content">
              <p>
                We try to keep the information on this website accurate, but product details, photos and timelines are
                examples and may vary for your project.
              </p>
            </Section>

            <Section title="Contact">
              <p>
                {business.name}
                <br />
                {business.address}
                <br />
                {business.phone}
                <br />
                {business.email}
              </p>
            </Section>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
