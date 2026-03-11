import PolicyLayout from "../components/PolicyLayout.jsx";

export default function TermsOfService() {
  return (
    <PolicyLayout title="Terms of Service" lastUpdated="March 1, 2026">
      {/* 1. Acceptance of Terms */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          1. Acceptance of Terms
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Welcome to DigitalForge. These Terms of Service ("Terms") constitute a
          legally binding agreement between you ("Client," "you," or "your") and
          DigitalForge ("Company," "we," "us," or "our"), governing your access
          to and use of our services, website (digitalforge.dev), deliverables,
          and any related tools or platforms.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          By engaging our services, signing a statement of work, submitting a
          project inquiry, or otherwise accessing our website and platforms, you
          acknowledge that you have read, understood, and agree to be bound by
          these Terms and our Privacy Policy. If you are entering into these
          Terms on behalf of a company or other legal entity, you represent that
          you have the authority to bind that entity to these Terms.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          If you do not agree to these Terms, you must not use our services or
          access our website.
        </p>
      </section>

      {/* 2. Services Description */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          2. Description of Services
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          DigitalForge is a professional IT agency specializing in the design,
          development, and deployment of digital solutions. Our services include,
          but are not limited to:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            <strong>Web Design &amp; Development</strong> — custom websites,
            web applications, landing pages, e-commerce platforms, and content
            management systems.
          </li>
          <li>
            <strong>Automation Systems</strong> — workflow automation, process
            optimization, API integrations, data pipelines, and custom
            automation tooling.
          </li>
          <li>
            <strong>AI-Powered Solutions</strong> — machine learning
            integrations, intelligent chatbots, natural language processing
            systems, recommendation engines, and custom AI/ML applications.
          </li>
          <li>
            <strong>Consulting &amp; Strategy</strong> — technical audits,
            digital transformation advisory, architecture planning, and
            technology stack selection.
          </li>
          <li>
            <strong>Maintenance &amp; Support</strong> — ongoing technical
            support, performance monitoring, security updates, and iterative
            improvements.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          The specific scope, timeline, deliverables, and pricing for each
          engagement will be defined in a separate Statement of Work ("SOW"),
          project proposal, or written agreement executed by both parties. In the
          event of a conflict between these Terms and an individual SOW, the SOW
          shall take precedence with respect to that project.
        </p>
      </section>

      {/* 3. Client Obligations */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          3. Client Obligations
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Successful delivery of our services depends on your active cooperation
          and timely participation. As a client, you agree to:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            Provide accurate, complete, and timely information, content, assets,
            and feedback necessary for the completion of the project.
          </li>
          <li>
            Designate a primary point of contact with decision-making authority
            to facilitate communication and approvals.
          </li>
          <li>
            Review and respond to deliverables, mockups, prototypes, and
            requests for approval within the timeframes specified in the SOW, or
            within five (5) business days if no timeframe is specified.
          </li>
          <li>
            Ensure that all materials you provide (including text, images,
            logos, trademarks, and data) do not infringe upon the intellectual
            property rights of any third party.
          </li>
          <li>
            Maintain the security of any credentials, access keys, or accounts
            shared with DigitalForge for the purpose of performing the services.
          </li>
          <li>
            Comply with all applicable laws and regulations related to the use
            and operation of the deliverables, including data protection and
            privacy laws.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          Delays caused by your failure to meet these obligations may result in
          adjusted timelines, additional fees, or both. DigitalForge shall not be
          held responsible for project delays attributable to late or incomplete
          client input.
        </p>
      </section>

      {/* 4. Intellectual Property */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          4. Intellectual Property
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          <strong>Client Materials.</strong> You retain all rights, title, and
          interest in any content, data, trademarks, and materials you provide
          to us. By providing these materials, you grant DigitalForge a
          non-exclusive, limited license to use them solely for the purpose of
          performing the agreed-upon services.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          <strong>Project Deliverables.</strong> Upon full payment of all fees
          associated with a project, ownership of the custom-developed
          deliverables (such as custom code, designs, and content created
          specifically for you) will transfer to you, unless otherwise specified
          in the SOW.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          <strong>Pre-Existing &amp; Reusable Materials.</strong> DigitalForge
          retains all rights to pre-existing intellectual property, proprietary
          tools, frameworks, libraries, templates, code snippets, and
          methodologies that we developed independently or prior to the
          engagement. Where such materials are incorporated into your
          deliverables, we grant you a perpetual, non-exclusive, royalty-free
          license to use them as part of the delivered project.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          <strong>Third-Party Components.</strong> Deliverables may include
          open-source software, third-party libraries, or licensed assets. These
          components remain subject to their respective licenses. We will
          identify any material third-party dependencies and their applicable
          license terms upon request.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          <strong>Portfolio Rights.</strong> Unless you request otherwise in
          writing, DigitalForge reserves the right to display the completed
          project in our portfolio, case studies, and marketing materials, and
          to identify you as a client.
        </p>
      </section>

      {/* 5. Payment Terms */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          5. Payment Terms
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          All fees, payment schedules, and billing arrangements will be outlined
          in the applicable SOW or project proposal. Unless otherwise agreed:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            A non-refundable deposit (typically 30–50% of the project total) is
            required before work begins. The exact amount will be stated in the
            SOW.
          </li>
          <li>
            Remaining payments are due according to the milestone schedule
            defined in the SOW, or upon project completion if no milestones are
            specified.
          </li>
          <li>
            Invoices are due within fourteen (14) days of the invoice date
            unless otherwise agreed in writing.
          </li>
          <li>
            Late payments will incur a fee of 1.5% per month (or the maximum
            rate permitted by law, whichever is lower) on the outstanding
            balance.
          </li>
          <li>
            All prices are quoted in the currency specified in the SOW. Taxes,
            duties, and similar charges are the responsibility of the Client
            unless explicitly stated otherwise.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          DigitalForge reserves the right to suspend or pause work on any
          project with overdue payments until the outstanding balance is settled.
          Ownership of deliverables will not transfer until all associated fees
          have been paid in full.
        </p>
      </section>

      {/* 6. Project Delivery */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          6. Project Delivery
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          We are committed to delivering high-quality work within the agreed
          timelines. The following terms apply to project delivery:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            <strong>Timelines.</strong> Estimated delivery dates are provided in
            good faith and are based on the information available at the time of
            the proposal. These are estimates, not guarantees, and may be
            adjusted based on project complexity, scope changes, or client
            delays.
          </li>
          <li>
            <strong>Revisions.</strong> Each project includes a defined number of
            revision rounds as specified in the SOW. Additional revisions beyond
            the agreed scope will be billed at our standard hourly rate or as
            otherwise agreed.
          </li>
          <li>
            <strong>Acceptance.</strong> Upon delivery of a milestone or final
            deliverable, you will have a review period (as defined in the SOW, or
            ten (10) business days by default) to inspect and accept the work.
            If no written objections are received within the review period, the
            deliverable is deemed accepted.
          </li>
          <li>
            <strong>Scope Changes.</strong> Any requests that fall outside the
            original scope of work will be treated as change orders. We will
            provide a written estimate for additional time and cost before
            proceeding with any out-of-scope work.
          </li>
        </ul>
      </section>

      {/* 7. Warranties & Disclaimers */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          7. Warranties &amp; Disclaimers
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          DigitalForge warrants that:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            All services will be performed in a professional and workmanlike
            manner, consistent with generally accepted industry standards.
          </li>
          <li>
            Deliverables will substantially conform to the specifications
            outlined in the applicable SOW at the time of delivery.
          </li>
          <li>
            We will use commercially reasonable efforts to ensure deliverables
            are free from material defects for a period of thirty (30) days
            following acceptance ("Warranty Period"). During the Warranty Period,
            we will correct any confirmed defects at no additional charge.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          <strong>Disclaimers.</strong> Except as expressly stated above, all
          services and deliverables are provided "as is" and "as available."
          DigitalForge makes no additional warranties, whether express, implied,
          statutory, or otherwise, including but not limited to implied
          warranties of merchantability, fitness for a particular purpose,
          non-infringement, or uninterrupted or error-free operation.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          We do not warrant that any website, application, or system will be
          completely free of bugs, vulnerabilities, or interruptions. We do not
          guarantee specific business results, revenue outcomes, search engine
          rankings, or conversion rates from the use of our deliverables.
        </p>
      </section>

      {/* 8. Limitation of Liability */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          8. Limitation of Liability
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          To the maximum extent permitted by applicable law:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            DigitalForge's total aggregate liability arising out of or related
            to these Terms or any SOW shall not exceed the total fees actually
            paid by you to DigitalForge for the specific project giving rise to
            the claim during the twelve (12) months preceding the event.
          </li>
          <li>
            In no event shall DigitalForge be liable for any indirect,
            incidental, special, consequential, punitive, or exemplary damages,
            including but not limited to loss of profits, revenue, data,
            business opportunities, goodwill, or anticipated savings, even if
            advised of the possibility of such damages.
          </li>
          <li>
            DigitalForge shall not be liable for damages arising from
            unauthorized modifications to deliverables made by the Client or
            third parties after delivery.
          </li>
          <li>
            DigitalForge shall not be liable for any losses resulting from
            third-party services, hosting providers, APIs, or integrations that
            are outside our direct control.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          These limitations apply regardless of the legal theory on which the
          claim is based, whether in contract, tort (including negligence),
          strict liability, or otherwise.
        </p>
      </section>

      {/* 9. Indemnification */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          9. Indemnification
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          You agree to indemnify, defend, and hold harmless DigitalForge, its
          officers, directors, employees, contractors, and affiliates from and
          against any and all claims, damages, losses, liabilities, costs, and
          expenses (including reasonable attorneys' fees) arising out of or
          related to:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            Your breach of these Terms or any applicable SOW.
          </li>
          <li>
            Your use or misuse of the deliverables in a manner not contemplated
            by the project scope.
          </li>
          <li>
            Any claim that materials you provided infringe upon the intellectual
            property or other rights of a third party.
          </li>
          <li>
            Your violation of any applicable law, regulation, or third-party
            right in connection with the operation or use of the deliverables.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          DigitalForge agrees to indemnify you against any third-party claim
          that our original work (excluding client-provided materials and
          third-party components) infringes upon the intellectual property rights
          of a third party, provided that you promptly notify us of such claim
          and grant us full control over the defense and settlement.
        </p>
      </section>

      {/* 10. Termination */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          10. Termination
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Either party may terminate an engagement under the following
          conditions:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            <strong>Termination for Convenience.</strong> Either party may
            terminate a project by providing thirty (30) days' written notice to
            the other party. In such cases, the Client shall pay for all work
            completed and expenses incurred up to the effective date of
            termination.
          </li>
          <li>
            <strong>Termination for Cause.</strong> Either party may terminate
            immediately upon written notice if the other party materially
            breaches these Terms or the applicable SOW and fails to cure such
            breach within fifteen (15) days of receiving written notice.
          </li>
          <li>
            <strong>Termination for Non-Payment.</strong> DigitalForge may
            suspend or terminate services immediately if any payment remains
            overdue for more than thirty (30) days.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          Upon termination, DigitalForge will deliver all completed work and
          work-in-progress to the Client, subject to payment of all outstanding
          fees. Any pre-paid, non-refundable deposits are not refundable upon
          termination. Sections relating to Intellectual Property,
          Confidentiality, Limitation of Liability, Indemnification, and
          Governing Law shall survive termination.
        </p>
      </section>

      {/* 11. Confidentiality */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          11. Confidentiality
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Both parties acknowledge that during the course of the engagement,
          each may receive or have access to confidential and proprietary
          information of the other party ("Confidential Information"). This
          includes, but is not limited to, business plans, technical data,
          trade secrets, customer lists, financial information, project
          specifications, and any information marked or reasonably understood to
          be confidential.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          Each party agrees to:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            Hold all Confidential Information in strict confidence and not
            disclose it to any third party without the prior written consent of
            the disclosing party.
          </li>
          <li>
            Use Confidential Information solely for the purpose of performing
            obligations or exercising rights under these Terms.
          </li>
          <li>
            Take reasonable measures to protect the confidentiality of the
            information, using at least the same degree of care used to protect
            its own confidential information.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          These confidentiality obligations do not apply to information that:
          (a) is or becomes publicly available through no fault of the receiving
          party; (b) was known to the receiving party prior to disclosure;
          (c) is independently developed without use of the Confidential
          Information; or (d) is required to be disclosed by law or legal
          process, provided that the receiving party gives prompt written notice
          to the disclosing party where legally permitted. These obligations
          shall survive for three (3) years following the termination of the
          engagement.
        </p>
      </section>

      {/* 12. Force Majeure */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          12. Force Majeure
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          Neither party shall be liable for any failure or delay in performing
          its obligations under these Terms to the extent that such failure or
          delay results from circumstances beyond the party's reasonable
          control. Such circumstances include, but are not limited to, acts of
          God, natural disasters, pandemics, epidemics, war, terrorism,
          government actions or orders, strikes, labor disputes, civil unrest,
          power failures, internet or telecommunications outages, cyberattacks,
          or failures of third-party services or infrastructure.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          The affected party must notify the other party promptly of the force
          majeure event and make reasonable efforts to mitigate its impact. If a
          force majeure event continues for more than sixty (60) days, either
          party may terminate the affected engagement upon written notice.
        </p>
      </section>

      {/* 13. Governing Law */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          13. Governing Law
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          These Terms and any disputes arising out of or in connection with them
          shall be governed by and construed in accordance with the laws of the
          jurisdiction in which DigitalForge is registered, without regard to its
          conflict of law provisions. The specific governing jurisdiction will
          be identified in the applicable SOW or, absent such specification,
          shall be the jurisdiction of DigitalForge's principal place of
          business.
        </p>
      </section>

      {/* 14. Dispute Resolution */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          14. Dispute Resolution
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          The parties agree to resolve any disputes arising from or related to
          these Terms through the following process:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            <strong>Negotiation.</strong> The parties shall first attempt to
            resolve any dispute through good-faith negotiation between
            designated representatives. Either party may initiate this process
            by providing written notice to the other party.
          </li>
          <li>
            <strong>Mediation.</strong> If the dispute is not resolved within
            thirty (30) days of the initial negotiation notice, the parties
            agree to submit the matter to non-binding mediation administered by
            a mutually agreed-upon mediator. The costs of mediation shall be
            shared equally.
          </li>
          <li>
            <strong>Arbitration or Litigation.</strong> If mediation is
            unsuccessful, either party may pursue resolution through binding
            arbitration or litigation in the courts of the governing
            jurisdiction. The prevailing party in any arbitration or litigation
            shall be entitled to recover reasonable attorneys' fees and costs.
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          Nothing in this section shall prevent either party from seeking
          injunctive or other equitable relief in a court of competent
          jurisdiction to protect its intellectual property rights or
          Confidential Information.
        </p>
      </section>

      {/* 15. Modifications to Terms */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          15. Modifications to Terms
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          DigitalForge reserves the right to update or modify these Terms at any
          time. When we make changes, we will update the "Last updated" date at
          the top of this page and, where appropriate, provide notice through
          our website or by email.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          Changes to these Terms will not apply retroactively to projects
          already governed by an executed SOW unless both parties agree in
          writing. Your continued engagement with DigitalForge after the
          effective date of any changes constitutes acceptance of the revised
          Terms.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          We encourage you to review these Terms periodically. For active
          engagements, material changes will be communicated directly to the
          designated client contact.
        </p>
      </section>

      {/* 16. Severability */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          16. Severability
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          If any provision of these Terms is found to be invalid, illegal, or
          unenforceable by a court of competent jurisdiction, that provision
          shall be modified to the minimum extent necessary to make it
          enforceable, or if modification is not possible, it shall be severed
          from these Terms. The remaining provisions shall continue in full
          force and effect.
        </p>
        <p className="text-black/70 leading-relaxed mb-4">
          The failure of either party to enforce any provision of these Terms
          shall not constitute a waiver of that provision or any other
          provision. No waiver shall be effective unless made in writing and
          signed by the waiving party.
        </p>
      </section>

      {/* 17. Entire Agreement */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          17. Entire Agreement
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          These Terms, together with the applicable SOW, project proposal, and
          our Privacy Policy, constitute the entire agreement between you and
          DigitalForge with respect to the subject matter herein and supersede
          all prior or contemporaneous communications, proposals,
          representations, and agreements, whether written or oral.
        </p>
      </section>

      {/* 18. Contact Information */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          18. Contact Information
        </h2>
        <p className="text-black/70 leading-relaxed mb-4">
          If you have any questions, concerns, or requests regarding these Terms
          of Service, please contact us:
        </p>
        <ul className="list-disc list-inside space-y-2 text-black/70 mb-4 ml-4">
          <li>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:meet.digitalforge@gmail.com"
              className="text-signal hover:underline"
            >
              meet.digitalforge@gmail.com
            </a>
          </li>
          <li>
            <strong>Website:</strong>{" "}
            <a
              href="https://digitalforge.dev"
              className="text-signal hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              digitalforge.dev
            </a>
          </li>
        </ul>
        <p className="text-black/70 leading-relaxed mb-4">
          We aim to respond to all inquiries within two (2) business days.
        </p>
      </section>
    </PolicyLayout>
  );
}
