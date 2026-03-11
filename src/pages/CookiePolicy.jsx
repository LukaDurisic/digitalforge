import PolicyLayout from "../components/PolicyLayout.jsx";

export default function CookiePolicy() {
  return (
    <PolicyLayout title="Cookie Policy" lastUpdated="March 1, 2026">
      {/* Introduction */}
      <section className="mb-8">
        <p className="text-black/70 leading-relaxed mb-4">
          DigitalForge ("we," "us," or "our") uses cookies and similar tracking
          technologies on our website at digitalforge.dev and across our digital
          services. This Cookie Policy explains what cookies are, how we use
          them, the types of cookies we deploy, and how you can manage your
          cookie preferences.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          By continuing to browse or use our website, you acknowledge that you
          have read and understand this Cookie Policy. Where required by
          applicable law, we will obtain your consent before placing
          non-essential cookies on your device.
        </p>
      </section>

      {/* What Are Cookies */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          What Are Cookies
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Cookies are small text files that are stored on your device (computer,
          tablet, or mobile phone) when you visit a website. They are widely used
          to make websites work more efficiently, provide a better user
          experience, and supply information to website operators.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          Cookies may be set by the website you are visiting ("first-party
          cookies") or by third-party services that the website uses for
          analytics, advertising, or other functionality ("third-party
          cookies"). In addition to traditional cookies, we may also use similar
          technologies such as web beacons, pixel tags, local storage, and
          session storage, all of which are covered by this policy.
        </p>
      </section>

      {/* How We Use Cookies */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          How We Use Cookies
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          We use cookies for a variety of purposes to operate, enhance, and
          secure our website and services. Specifically, cookies help us to:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            Ensure our website functions correctly and deliver core features
            such as page navigation, form submissions, and secure access areas
          </li>
          <li>
            Remember your preferences, such as language, region, and display
            settings, so you do not need to re-enter them on each visit
          </li>
          <li>
            Analyze how visitors interact with our website so we can identify
            areas for improvement and optimize the user experience
          </li>
          <li>
            Measure the effectiveness of our marketing campaigns and understand
            which channels drive meaningful engagement
          </li>
          <li>
            Detect and prevent security threats, fraudulent activity, and
            violations of our Terms of Service
          </li>
          <li>
            Provide relevant content and, where applicable, personalized
            recommendations based on your browsing behavior
          </li>
        </ul>
      </section>

      {/* Types of Cookies */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Types of Cookies We Use
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          The cookies we use fall into the following categories. Each serves a
          distinct purpose and may be enabled or disabled depending on your
          preferences, except for essential cookies, which are required for the
          website to operate.
        </p>

        {/* Essential Cookies */}
        <div className="border border-black/10 rounded-xl p-6 mb-4">
          <div className="flex items-start gap-4 mb-3">
            <span className="shrink-0 mt-1 w-3 h-3 rounded-full bg-signal" />
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Essential Cookies
              </h3>
              <span className="text-xs font-mono text-black/40 uppercase tracking-wider">
                Always Active
              </span>
            </div>
          </div>
          <p className="text-black/70 leading-relaxed mb-3">
            These cookies are strictly necessary for the website to function.
            They enable core features such as page navigation, access to secure
            areas, and form submission. Without these cookies, the website cannot
            operate properly, and they cannot be disabled.
          </p>
          <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
            <li>Session management and authentication</li>
            <li>Security tokens and CSRF protection</li>
            <li>Load balancing and server routing</li>
            <li>Cookie consent preferences</li>
          </ul>
        </div>

        {/* Performance / Analytics Cookies */}
        <div className="border border-black/10 rounded-xl p-6 mb-4">
          <div className="flex items-start gap-4 mb-3">
            <span className="shrink-0 mt-1 w-3 h-3 rounded-full bg-blue-500" />
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Performance &amp; Analytics Cookies
              </h3>
              <span className="text-xs font-mono text-black/40 uppercase tracking-wider">
                Optional
              </span>
            </div>
          </div>
          <p className="text-black/70 leading-relaxed mb-3">
            These cookies collect anonymous, aggregated data about how visitors
            interact with our website. They help us understand which pages are
            visited most frequently, how users navigate between pages, and
            whether users encounter error messages. All information collected is
            statistical and cannot be used to identify individual visitors.
          </p>
          <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
            <li>Page view counts and traffic sources</li>
            <li>Bounce rates and average session duration</li>
            <li>User flow and navigation patterns</li>
            <li>Performance metrics such as page load times</li>
          </ul>
        </div>

        {/* Functional Cookies */}
        <div className="border border-black/10 rounded-xl p-6 mb-4">
          <div className="flex items-start gap-4 mb-3">
            <span className="shrink-0 mt-1 w-3 h-3 rounded-full bg-emerald-500" />
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Functional Cookies
              </h3>
              <span className="text-xs font-mono text-black/40 uppercase tracking-wider">
                Optional
              </span>
            </div>
          </div>
          <p className="text-black/70 leading-relaxed mb-3">
            Functional cookies allow our website to remember choices you make
            and provide enhanced, personalized features. They may be set by us
            or by third-party providers whose services we have integrated into
            our pages. If you do not allow these cookies, some or all of these
            features may not function properly.
          </p>
          <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
            <li>Language and region preferences</li>
            <li>Dark mode or display customization settings</li>
            <li>Live chat and customer support widget state</li>
            <li>Previously submitted form data for convenience</li>
          </ul>
        </div>

        {/* Marketing / Advertising Cookies */}
        <div className="border border-black/10 rounded-xl p-6 mb-4">
          <div className="flex items-start gap-4 mb-3">
            <span className="shrink-0 mt-1 w-3 h-3 rounded-full bg-amber-500" />
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                Marketing &amp; Advertising Cookies
              </h3>
              <span className="text-xs font-mono text-black/40 uppercase tracking-wider">
                Optional
              </span>
            </div>
          </div>
          <p className="text-black/70 leading-relaxed mb-3">
            These cookies are used to deliver advertisements and marketing
            communications that are relevant to you and your interests. They may
            also be used to limit the number of times you see an advertisement
            and to measure the effectiveness of advertising campaigns.
            Marketing cookies are typically set by third-party advertising
            networks with our permission.
          </p>
          <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
            <li>Ad targeting and retargeting across platforms</li>
            <li>Campaign performance measurement and attribution</li>
            <li>Interest-based audience segmentation</li>
            <li>Social media sharing and tracking pixels</li>
          </ul>
        </div>
      </section>

      {/* Third-Party Cookies */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Third-Party Cookies
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Some cookies on our website are placed by third-party services that
          appear on our pages. We do not control these third-party cookies and
          their use is governed by the privacy and cookie policies of the
          respective third parties. Third-party services we may use include:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            <strong>Google Analytics</strong> &mdash; for website traffic
            analysis and usage reporting
          </li>
          <li>
            <strong>Google Ads</strong> &mdash; for advertising campaign
            measurement and remarketing
          </li>
          <li>
            <strong>Meta (Facebook) Pixel</strong> &mdash; for advertising
            attribution and audience insights
          </li>
          <li>
            <strong>LinkedIn Insight Tag</strong> &mdash; for B2B campaign
            analytics and conversion tracking
          </li>
          <li>
            <strong>HubSpot</strong> &mdash; for marketing automation, lead
            tracking, and CRM integration
          </li>
          <li>
            <strong>Hotjar or similar tools</strong> &mdash; for heatmaps,
            session recordings, and user experience research
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          We encourage you to review the privacy and cookie policies of these
          third-party providers to understand how they process your data.
        </p>
      </section>

      {/* Cookie Duration */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Cookie Duration
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Cookies can remain on your device for different periods of time
          depending on their purpose:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            <strong>Session cookies</strong> &mdash; These are temporary cookies
            that are erased when you close your browser. They are used to
            maintain your session state as you navigate between pages.
          </li>
          <li>
            <strong>Persistent cookies</strong> &mdash; These cookies remain on
            your device for a set period of time or until you manually delete
            them. They are used to remember your preferences and actions across
            multiple visits. Depending on the cookie, the duration may range
            from a few days to up to two years.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          We review the cookies we use on a regular basis and ensure that no
          cookie persists longer than is necessary for its stated purpose.
        </p>
      </section>

      {/* Managing Cookies */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Managing Your Cookie Preferences
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          You have the right to decide whether to accept or reject cookies
          (except essential cookies, which are required for the website to
          function). You can manage your cookie preferences in several ways:
        </p>

        <h3 className="text-lg font-semibold tracking-tight mb-3 mt-6">
          Cookie Consent Banner
        </h3>
        <p className="text-black/70 leading-relaxed mb-4">
          When you first visit our website, you will be presented with a cookie
          consent banner that allows you to accept or decline non-essential
          cookies. You can change your preferences at any time by clicking the
          cookie settings link in our website footer.
        </p>

        <h3 className="text-lg font-semibold tracking-tight mb-3 mt-6">
          Browser Settings
        </h3>
        <p className="text-black/70 leading-relaxed mb-4">
          Most web browsers allow you to control cookies through their settings.
          Below are instructions for managing cookies in the most commonly used
          browsers:
        </p>

        <div className="space-y-4 mb-4">
          <div className="border border-black/10 rounded-lg p-4">
            <h4 className="font-semibold mb-1">Google Chrome</h4>
            <p className="text-black/70 text-sm leading-relaxed">
              Go to Settings &gt; Privacy and Security &gt; Cookies and other
              site data. From here you can block third-party cookies, block all
              cookies, or clear cookies when you close the browser. You can also
              add specific sites to an allow or block list.
            </p>
          </div>

          <div className="border border-black/10 rounded-lg p-4">
            <h4 className="font-semibold mb-1">Mozilla Firefox</h4>
            <p className="text-black/70 text-sm leading-relaxed">
              Go to Settings &gt; Privacy &amp; Security &gt; Cookies and Site
              Data. Firefox offers Enhanced Tracking Protection with Standard,
              Strict, and Custom levels. You can also manage exceptions for
              individual websites and clear stored cookies.
            </p>
          </div>

          <div className="border border-black/10 rounded-lg p-4">
            <h4 className="font-semibold mb-1">Safari</h4>
            <p className="text-black/70 text-sm leading-relaxed">
              Go to Preferences &gt; Privacy. Safari blocks cross-site tracking
              by default through Intelligent Tracking Prevention. You can also
              block all cookies entirely or manage website data to remove cookies
              from specific sites.
            </p>
          </div>

          <div className="border border-black/10 rounded-lg p-4">
            <h4 className="font-semibold mb-1">Microsoft Edge</h4>
            <p className="text-black/70 text-sm leading-relaxed">
              Go to Settings &gt; Cookies and site permissions &gt; Manage and
              delete cookies and site data. Edge allows you to block third-party
              cookies, block all cookies, and clear cookies on browser close. You
              can also configure tracking prevention at Basic, Balanced, or
              Strict levels.
            </p>
          </div>
        </div>

        <p className="text-black/70 leading-relaxed mb-4">
          Please note that restricting or disabling cookies may impact the
          functionality of our website. Some features may not work as intended
          if essential cookies are blocked.
        </p>
      </section>

      {/* Cookie Consent */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Cookie Consent
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Where required by applicable privacy legislation&mdash;including the
          EU General Data Protection Regulation (GDPR), the UK GDPR, and the
          ePrivacy Directive&mdash;we obtain your informed consent before
          placing non-essential cookies on your device. Essential cookies do not
          require consent as they are necessary for the website to function.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          You may withdraw your consent at any time by adjusting your cookie
          preferences through our cookie settings or by modifying your browser
          settings. Withdrawing consent does not affect the lawfulness of any
          processing carried out prior to withdrawal.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          For visitors in regions where cookie consent is not legally required,
          cookies may be placed upon your first visit. You can still opt out at
          any time using the methods described above.
        </p>
      </section>

      {/* Do Not Track Signals */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Do Not Track Signals
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Some web browsers transmit "Do Not Track" (DNT) signals to the
          websites you visit. There is currently no universally accepted
          standard for how websites should respond to DNT signals. As a result,
          our website does not currently alter its data collection or tracking
          practices in response to DNT signals.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          However, we respect the Global Privacy Control (GPC) signal where
          required by applicable law. If your browser sends a GPC signal, we
          will treat it as a valid opt-out request for the sale or sharing of
          personal information, as applicable under laws such as the California
          Consumer Privacy Act (CCPA).
        </p>
      </section>

      {/* Updates to This Policy */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Updates to This Policy
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          We may update this Cookie Policy from time to time to reflect changes
          in technology, legislation, our business operations, or our use of
          cookies. When we make material changes, we will update the "Last
          updated" date at the top of this page and, where appropriate, notify
          you through a prominent notice on our website or via email.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          We encourage you to review this Cookie Policy periodically to stay
          informed about how we use cookies and related technologies.
        </p>
      </section>

      {/* Contact Information */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Contact Information
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          If you have any questions, concerns, or requests regarding this Cookie
          Policy or our use of cookies and similar technologies, please contact
          us:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:meet.digitalforge@gmail.com"
              className="text-signal underline underline-offset-2 hover:text-black transition-colors"
            >
              meet.digitalforge@gmail.com
            </a>
          </li>
          <li>
            <strong>Website:</strong>{" "}
            <a
              href="https://digitalforge.dev"
              className="text-signal underline underline-offset-2 hover:text-black transition-colors"
            >
              digitalforge.dev
            </a>
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          We will respond to your inquiry within a reasonable timeframe and no
          later than required by applicable law.
        </p>
      </section>
    </PolicyLayout>
  );
}
