import React from 'react';
import { PageRoute } from '../types';
import { LegalDocumentLayout } from '../components/LegalDocumentLayout';

interface RefundPolicyPageProps {
  onNavigate: (route: PageRoute) => void;
}

/**
 * Dedicated Refund Policy page (/refund-policy/).
 */
export const RefundPolicyPage: React.FC<RefundPolicyPageProps> = ({
  onNavigate,
}) => {
  return (
    <LegalDocumentLayout
      title="Refund Policy"
      headingId="refund-policy-hero-title"
      onNavigate={onNavigate}
    >
      <div className="space-y-5 text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
        <h2 className="text-2xl sm:text-3xl font-bold font-['Outfit'] text-white">
          Refund Policy
        </h2>

        <p>
          At Chine Digital, we strive to deliver exceptional services and ensure customer
          satisfaction. Our refund policy outlines the terms and conditions under which refunds may
          be granted for orders placed with us. Please review this policy carefully before placing
          an order.
        </p>

        <section className="space-y-3 pt-2">
          <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
            1 . Cancellation Before Work Commencement or Within 24 Hours
          </h3>
          <p>
            Customers may cancel their order within the first 24 hours of placing it or before we
            begin work. In such cases, a refund will be issued, excluding the following
            non-refundable fees:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-[#CBD5E1]">
            <li>
              <strong className="text-white">Processing Fee:</strong> Covers administrative costs for
              order processing and project initiation.
            </li>
            <li>
              <strong className="text-white">Domain Purchase Fee:</strong> If a domain name has
              already been purchased for the customer, the associated cost is non-refundable.
            </li>
            <li>
              <strong className="text-white">Server Purchase Fee:</strong> If server space has been
              acquired for the project, this cost will not be refunded.
            </li>
          </ul>
          <p>
            The refund amount will be calculated after deducting the above non-refundable fees.
          </p>
        </section>

        <section className="space-y-3 pt-2">
          <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
            2 . Cancellation After Work Commencement or After 24 Hours
          </h3>
          <p>
            If a customer cancels the order after work has commenced or after the initial 24-hour
            period, no refund will be provided, regardless of the work completed up to that point.
          </p>
        </section>

        <section className="space-y-3 pt-2">
          <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
            3. Cancellation After More Than 50% Work Completion
          </h3>
          <p>
            If the project has progressed beyond 50% completion, the full project cost will remain
            due and payable. No refund will be issued under these circumstances.
          </p>
        </section>

        <section className="space-y-3 pt-2">
          <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
            Terms and Conditions
          </h3>
          <ul className="list-disc pl-6 space-y-1.5 text-[#CBD5E1]">
            <li>All refund requests must be submitted in writing to our customer service department.</li>
            <li>Refunds will be processed using the same payment method as the original transaction.</li>
            <li>Refund eligibility and the final refund amount will be determined solely by Chine Digital.</li>
            <li>
              Chine Digital reserves the right to modify this refund policy at any time without prior
              notice. Customers are encouraged to review the policy periodically for updates.
            </li>
            <li>
              By placing an order with Chine Digital, customers confirm that they have read,
              understood, and agreed to the terms outlined in this refund policy.
            </li>
          </ul>
        </section>

        <p>
          For any questions or concerns regarding our refund policy, please contact our customer
          service team. We appreciate your business and look forward to serving you.
        </p>

        <p>Thank you for choosing Chine Digital.</p>
      </div>
    </LegalDocumentLayout>
  );
};

export default RefundPolicyPage;

