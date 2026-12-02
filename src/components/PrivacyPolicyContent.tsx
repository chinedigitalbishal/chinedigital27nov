import React from 'react';

/**
 * Verbatim Privacy Policy content for CHINE DIGITAL.
 * Shared across the /privacy-policy/ page and the legal dialog modal.
 */
export const PrivacyPolicyContent: React.FC = () => {
  return (
    <div className="space-y-5 text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
      <h2 className="text-2xl sm:text-3xl font-bold font-['Outfit'] text-white">
        Privacy Policy for CHINE DIGITAL
      </h2>

      <p>
        At CHINE DIGITAL, accessible via www.chinedigital.com.au, we prioritize the privacy of our
        visitors. This Privacy Policy explains the types of information collected and recorded by
        CHINE DIGITAL and how we use it.
      </p>

      <p>
        If you have any questions or require further details about our Privacy Policy, please feel
        free to contact us.
      </p>

      <section className="space-y-3 pt-2">
        <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">Log Files</h3>
        <p>
          CHINE DIGITAL follows standard practices for using log files. These files record
          visitors’ activities when they visit websites. All hosting companies utilize log files as
          part of their analytics services. The data collected includes:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-[#CBD5E1]">
          <li>Internet Protocol (IP)</li>
          <li>Browser type</li>
          <li>Internet Service Provider (ISP)</li>
          <li>Date and time of visit</li>
          <li>Referring/exit pages</li>
          <li>Number of clicks</li>
        </ul>
        <p>
          This information is not linked to any personally identifiable data. It is used solely for
          analyzing trends, administering the website, tracking user navigation, and gathering
          demographic insights.
        </p>
      </section>

      <section className="space-y-3 pt-2">
        <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
          Cookies and Web Beacons
        </h3>
        <p>
          Like most websites, CHINE DIGITAL uses cookies to enhance user experience. Cookies store
          information such as:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-[#CBD5E1]">
          <li>Visitor preferences</li>
          <li>Pages accessed or visited</li>
        </ul>
        <p>
          This information helps us optimize website content based on visitors’ browser types and
          preferences.
        </p>
      </section>

      <section className="space-y-3 pt-2">
        <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
          Third-Party Advertising Partners
        </h3>
        <p>
          CHINE DIGITAL may use third-party advertising networks or services that employ
          technologies like cookies, JavaScript, or web beacons. These tools help:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-[#CBD5E1]">
          <li>Deliver personalized ads</li>
          <li>Measure advertising effectiveness</li>
        </ul>
        <p>
          When advertisements or links appear on CHINE DIGITAL, these third-party networks may
          automatically receive your IP address. Note that CHINE DIGITAL has no access to or
          control over cookies or technologies used by third-party advertisers.
        </p>
        <p>
          For more detailed information, please consult the Privacy Policies of our third-party
          advertising partners. Their respective policies may also provide instructions on how to
          opt out of specific data collection methods.
        </p>
      </section>

      <section className="space-y-3 pt-2">
        <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
          Third-Party Privacy Policies
        </h3>
        <p>
          CHINE DIGITAL’s Privacy Policy does not extend to other websites or advertisers. We
          encourage you to review the Privacy Policies of third-party sites to understand their
          data practices and opt-out options. You can manage cookies through your browser
          settings. For more information, visit your browser’s support website.
        </p>
      </section>

      <section className="space-y-3 pt-2">
        <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
          Children’s Privacy
        </h3>
        <p>
          Protecting children’s privacy online is a priority. We encourage parents and guardians to
          observe and guide their children’s internet activity.
        </p>
        <p>
          CHINE DIGITAL does not knowingly collect personal information from children under the age
          of 13. If you believe your child has provided such information on our website, please
          contact us immediately. We will take prompt action to remove it from our records.
        </p>
      </section>

      <section className="space-y-3 pt-2">
        <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
          Online Privacy Policy Scope
        </h3>
        <p>
          This Privacy Policy applies only to online activities on www.chinedigital.com.au. It
          covers information shared and collected through our website. This policy does not apply
          to data collected offline or through other channels.
        </p>
      </section>

      <section className="space-y-3 pt-2">
        <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">Consent</h3>
        <p>By using our website, you consent to this Privacy Policy and agree to its terms.</p>
        <p>
          If you have further questions or need clarification, please contact us through our
          website.
        </p>
      </section>
    </div>
  );
};

