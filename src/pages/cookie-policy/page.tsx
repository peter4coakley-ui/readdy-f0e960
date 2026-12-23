import LegalLayout, {
  LegalList,
  LegalSection,
} from "@/components/feature/LegalLayout";

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      title="Cookie Policy"
      updated="November 13, 2026"
      intro="A short, plain explanation of what this website stores in your browser — and what it deliberately does not do."
    >
      <LegalSection heading="What cookies and local storage are">
        <p>
          Cookies are small text files a website can ask your browser to keep.
          Local storage does a similar job: your browser holds a small value so the
          site can remember something between visits. Neither one can read files on
          your device.
        </p>
      </LegalSection>

      <LegalSection heading="What this site uses">
        <p>
          We keep this to the minimum needed for the site to behave sensibly:
        </p>
        <LegalList
          items={[
            "A single preference recorded in your browser's local storage when you dismiss the cookie notice, so the notice does not keep reappearing.",
            "Normal web server and security logs generated when any web page is loaded, which may include your IP address, browser type and the page requested.",
          ]}
        />
        <p>
          That is the whole list. There are no advertising cookies, no retargeting
          pixels and no cross-site tracking on this site, and we do not build a
          profile of you.
        </p>
      </LegalSection>

      <LegalSection heading="What we do not use">
        <LegalList
          items={[
            "No advertising or remarketing cookies",
            "No social media tracking pixels",
            "No third-party profiling or data-broker scripts",
            "No analytics platform is installed on this site at this time. If one is ever added, this page will be updated first and the notice will reflect it.",
          ]}
        />
      </LegalSection>

      <LegalSection heading="Third-party files">
        <p>
          To render properly the site loads fonts and icons from third-party
          content networks. When your browser fetches those files, it connects
          directly to that provider, which will see your IP address as part of the
          normal request. We do not control their logging practices, and we do not
          pass your name, phone or email to them.
        </p>
      </LegalSection>

      <LegalSection heading="Clearing what is stored">
        <p>
          You can clear cookies and local storage at any time in your browser
          settings, usually under Privacy or Site Data. Clearing it simply means the
          cookie notice will appear again on your next visit. Blocking storage
          entirely does not stop you from reading the site or sending a quote
          request.
        </p>
      </LegalSection>

      <LegalSection heading="More information">
        <p>
          For how we handle the details you send us, see our privacy policy. If you
          have a question about this policy, call or email us and we will answer it
          directly.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}