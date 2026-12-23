import { Link } from "react-router-dom";
import LegalLayout, {
  LegalList,
  LegalSection,
} from "@/components/feature/LegalLayout";

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="November 13, 2026"
      intro="This policy explains what information Henry's Window Cleaning LLC collects when you contact us or request an estimate, why we collect it, and the choices you have. It covers this website, our quote form, and calls, texts or emails to us."
    >
      <LegalSection heading="Who we are">
        <p>
          Henry&apos;s Window Cleaning LLC is a locally owned exterior cleaning
          and holiday lighting business based in Ozark, Missouri, serving
          Springfield, Nixa, Republic, Battlefield, Willard, Rogersville and the
          surrounding 417 area.
        </p>
        <p>
          For anything in this policy you can reach Dylan Henry at{" "}
          <a
            href="tel:+14172470493"
            className="underline hover:text-accent-500 cursor-pointer whitespace-nowrap"
          >
            (417) 247-0493
          </a>{" "}
          or{" "}
          <a
            href="mailto:dylanhenry399@gmail.com"
            className="underline hover:text-accent-500 cursor-pointer break-all"
          >
            dylanhenry399@gmail.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Information you give us">
        <p>
          We only collect what you choose to send. When you submit the free quote
          form on this site, that includes:
        </p>
        <LegalList
          items={[
            "Your name",
            "Your phone number and email address",
            "The property address or ZIP code for the work",
            "The service you are interested in and whether the property is residential or commercial",
            "Any project details you type into the message box",
          ]}
        />
        <p>
          If you call, text or email us instead, we receive whatever you share in
          that conversation, including your phone number and any photos of the
          property you send so we can estimate the work.
        </p>
        <p>
          We do not ask for payment card numbers, government ID numbers or any
          sensitive personal information through this website.
        </p>
      </LegalSection>

      <LegalSection heading="Why we use it">
        <LegalList
          items={[
            "To reply to your request and prepare an estimate for the work",
            "To schedule the job and confirm details like date, access and scope",
            "To follow up after the work, including any touch-ups or questions",
            "To keep ordinary business records of quotes and completed jobs",
            "To respond if you contact us later about the same property",
          ]}
        />
        <p>
          We do not use your details for automated marketing, and we do not put
          you on a mailing list because you requested a quote.
        </p>
      </LegalSection>

      <LegalSection heading="Cookies and local storage">
        <p>
          This site sets no advertising cookies and runs no cross-site tracking.
          It stores one small preference in your browser so the cookie notice does
          not reappear on every visit. The details are in our{" "}
          <Link
            to="/cookie-policy"
            className="underline hover:text-accent-500 cursor-pointer"
          >
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Who we share it with">
        <p>
          We do not sell, rent or trade your information. It is seen by Dylan and
          the crew who need it to quote or do the work, and by the service
          providers that keep this website running and deliver form submissions to
          us. Those providers only process the data on our instructions.
        </p>
        <p>
          We may also disclose information where we are legally required to, for
          example in response to a valid request from law enforcement or a court.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <p>
          Quote requests and job records are kept only as long as we need them for
          the reason they were collected — normally long enough to quote the work,
          complete it and keep a normal business record of it. If you would like
          your information deleted sooner, ask us and we will remove it unless we
          are required to keep a particular record.
        </p>
      </LegalSection>

      <LegalSection heading="Security">
        <p>
          We take reasonable steps to protect the information you send us, and
          access is limited to the people who need it. That said, no website,
          email or text message transmission is completely secure, so please avoid
          sending anything sensitive through the quote form.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <LegalList
          items={[
            "Ask what information we hold about you",
            "Ask us to correct a detail that is wrong",
            "Ask us to delete your quote request or job record",
            "Ask us to stop contacting you",
          ]}
        />
        <p>
          Call or email us and we will handle the request directly. You can also
          clear the cookie preference from your own browser settings at any time.
        </p>
      </LegalSection>

      <LegalSection heading="Children">
        <p>
          This site is intended for adults arranging work on a property. We do not
          knowingly collect information from children under 13. If you believe a
          child has sent us details, contact us and we will delete them.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          If how we handle information changes, we will update this page and the
          date at the top. The version published here is the one that applies.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}