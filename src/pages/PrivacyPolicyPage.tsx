import React from 'react';
import { PageRoute } from '../types';
import { LegalDocumentLayout } from '../components/LegalDocumentLayout';
import { PrivacyPolicyContent } from '../components/PrivacyPolicyContent';

interface PrivacyPolicyPageProps {
  onNavigate: (route: PageRoute) => void;
}

/**
 * Dedicated Privacy Policy page (/privacy-policy/).
 */
export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onNavigate,
}) => {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      headingId="privacy-policy-hero-title"
      onNavigate={onNavigate}
    >
      <PrivacyPolicyContent />
    </LegalDocumentLayout>
  );
};

export default PrivacyPolicyPage;
