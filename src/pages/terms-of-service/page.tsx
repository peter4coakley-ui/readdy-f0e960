import LegalLayout, {
  LegalList,
  LegalSection,
} from "@/components/feature/LegalLayout";

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated="November 13, 2026"
      intro="These terms cover the estimates we give, how jobs are scheduled, and how we handle the work itself for residential and commercial customers in and around Springfield, Missouri. Requesting a quote or booking work means you accept them."
    >
      <LegalSection heading="Who you are working with">
        <p>
          Work is performed by Henry&apos;s Window Cleaning LLC of Ozark,
          Missouri. When these terms say &ldquo;we&rdquo; or &ldquo;us,&rdquo; that
          means the business; &ldquo;you&rdquo; means the customer requesting the
          work.
        </p>
      </LegalSection>

      <LegalSection heading="Estimates and pricing">
        <LegalList
          items={[
            "Estimates are free. We give them on site, or from photos and measurements if you prefer to start that way.",
            "A quote is firm for the scope we discussed and is held for 30 days from the date we send it.",
            "If the property turns out to be materially different from what we were shown — extra stories, heavier buildup, hidden damage, or added areas — we will tell you before starting and re-quote rather than surprise you afterwards.",
            "We do not add charges without your approval.",
          ]}
        />
        <p>
          Any starting or package figure mentioned on this site is a starting
          point for typical work, not a fixed price for your property. The number
          on your written estimate is the number that applies.
        </p>
      </LegalSection>

      <LegalSection heading="Scheduling and weather">
        <p>
          Exterior work depends on the weather. Rain, high wind, freezing
          temperatures or unsafe roof and ladder conditions can push a job to the
          next workable day. We will contact you as early as we can when that
          happens and offer the next available slot.
        </p>
        <p>
          If you need to move an appointment, give us at least 24 hours notice
          where possible so the slot can go to another customer.
        </p>
      </LegalSection>

      <LegalSection heading="Access and your property">
        <LegalList
          items={[
            "Please make sure we can reach the areas to be cleaned, and move vehicles, planters, furniture and fragile items away from the work area.",
            "For washing and window work we may need an outdoor water spigot and a working outdoor outlet.",
            "Please let us know in advance about loose shutters, damaged trim, failing seals, fragile screens, or anything else that should not be touched.",
            "You confirm you are authorised to approve work on the property.",
          ]}
        />
        <p>
          We take care while on site and protect landscaping and surfaces as we
          work. We are not responsible for pre-existing defects, loose fittings or
          damage that a normal exterior cleaning process would not cause.
        </p>
      </LegalSection>

      <LegalSection heading="Holiday lighting">
        <LegalList
          items={[
            "Holiday lighting is a seasonal installation. Design, install, mid-season maintenance and the January take-down are included in the quoted price.",
            "The strands, clips, timers and connections we install remain our hardware and are stored and maintained by us between seasons.",
            "We hang lights. We do not perform electrical work — new outlets, dedicated circuits or wiring changes need a qualified electrician.",
            "Please do not modify, move or add to an installed display yourself; it affects both safety and any maintenance we owe you.",
          ]}
        />
      </LegalSection>

      <LegalSection heading="If something is not right">
        <p>
          Every job ends with a walk-through so you can point out anything you want
          touched up. If you notice a problem after we leave, tell us within 7 days
          and we will come back to put it right. This covers the quality of our
          work; it does not cover new soiling, weather, or damage caused by someone
          else after we finished.
        </p>
      </LegalSection>

      <LegalSection heading="Payment">
        <LegalList
          items={[
            "Payment is due when the work is completed unless we agreed something different in writing before the job.",
            "We accept the payment methods listed on your invoice. Please do not send card details through the website form.",
            "If an invoice is unpaid well past its due date we may pause further scheduled work until the balance is settled.",
          ]}
        />
      </LegalSection>

      <LegalSection heading="Liability">
        <p>
          Our responsibility is limited to the work we were hired to perform. We
          are not liable for indirect or consequential losses such as lost rent,
          lost business or missed events arising from a delay caused by weather or
          scheduling.
        </p>
        <p>
          Nothing in these terms excludes any liability that cannot be excluded
          under Missouri law.
        </p>
      </LegalSection>

      <LegalSection heading="Use of this website">
        <p>
          The text, photos and layout on this site belong to Henry&apos;s Window
          Cleaning LLC. Please do not copy our photos or content for another
          business. Quotes submitted through the site are requests for an estimate,
          not a confirmed booking until we reply and confirm a date.
        </p>
      </LegalSection>

      <LegalSection heading="Governing law">
        <p>
          These terms are governed by the laws of the State of Missouri. Any
          dispute will be handled in the state or federal courts serving Greene
          County, Missouri.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to these terms">
        <p>
          We may update these terms as the business or our services change. The
          version published on this page, with the date shown at the top, is the
          one that applies to new work.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}