import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  FileCheck2,
  Globe,
  Home,
  KeyRound,
  LayoutTemplate,
  MapPin,
  Megaphone,
  Minus,
  Phone,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { PageRoute } from '../types';
import cleaningHeroImg from '../assets/images/cleaning-industry-website-design-web-hero.webp';
import cleaningBackdropImg from '../assets/images/cleaning-industry-website-design-seo-ai-backdrop.webp';
import cleaningStudioImg from '../assets/images/cleaning-industry-website-design-business-studio.webp';
import cleaningInteriorImg from '../assets/images/cleaning-industry-website-design-commercial-interior.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface CleaningIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const CleaningIndustryWebsiteDesignPage: React.FC<
  CleaningIndustryWebsiteDesignPageProps
> = ({ onNavigate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [interiorImgFailed, setInteriorImgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'cleaning-company-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/industries/cleaning/#service',
          name: 'Cleaning Company Website Design Gold Coast',
          alternateName: [
            'cleaning company website design gold coast',
            'cleaning business website design Gold Coast',
            'commercial cleaning website design',
            'residential cleaning website design Gold Coast',
          ],
          serviceType: 'Cleaning Company Website Design & Local SEO',
          url: 'https://chinedigital.com.au/industries/cleaning/',
          description:
            'Cleaning company website design Gold Coast by Chine Digital. Mobile-friendly sites with local SEO, easy quotes and AI-ready content. Get in touch.',
          provider: {
            '@type': 'LocalBusiness',
            name: 'Chine Digital',
            url: 'https://chinedigital.com.au/',
            telephone: '+61485921955',
            email: 'admin@chinedigital.com.au',
            foundingDate: '2017',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Carrara',
              addressRegion: 'QLD',
              addressCountry: 'AU',
            },
          },
          areaServed: [
            'Gold Coast',
            'Southport',
            'Surfers Paradise',
            'Broadbeach',
            'Robina',
            'Burleigh Heads',
            'Nerang',
            'Helensvale',
            'Coomera',
            'Palm Beach',
            'Coolangatta',
            'Brisbane',
            'Sydney',
            'Melbourne',
            'Perth',
            'Adelaide',
            'Canberra',
            'Australia',
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://chinedigital.com.au/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Website Design Gold Coast',
              item: 'https://chinedigital.com.au/website-design-gold-coast/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Cleaning Company Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/cleaning/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does cleaning company website design cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "The cost depends on your website's size, design requirements, content, functionality and required integrations. A straightforward cleaning business website generally requires fewer resources than a customised website with multiple service pages, online booking functionality, payment systems or CRM integrations. Chine Digital provides quotations based on your specific requirements. Contact us to discuss your project and request a tailored proposal.",
              },
            },
            {
              '@type': 'Question',
              name: 'What should a professional cleaning company website include?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A professional cleaning website should clearly present your services, genuine service areas, contact information and enquiry options. Useful features may include individual cleaning service pages, mobile-friendly navigation, quotation forms, relevant photographs, genuine customer reviews and information about your business. Additional booking functionality or automated systems can be considered when they provide a practical benefit.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can Chine Digital help my cleaning company appear on Google?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. Chine Digital provides website development and SEO services designed to support search visibility. Our approach can include website structure, technical SEO, relevant content, local SEO and Google Business Profile optimisation. Search rankings depend on multiple factors, including competition, website quality and Google's systems. Specific positions or enquiry volumes cannot be guaranteed.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can my cleaning website appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "A cleaning website may be eligible to appear as a supporting source in Google AI Overviews when it is indexed and meets Google's applicable search requirements. We focus on helpful content, accessible website information, clear answers and sound SEO practices to support discoverability. However, Google determines which sources appear in AI-generated search experiences, and inclusion cannot be guaranteed.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do you create websites for residential and commercial cleaning companies?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Our website design solutions can be tailored to residential cleaning companies, commercial cleaning contractors, bond cleaners, carpet cleaning providers and specialised cleaning businesses. The website structure and functionality are planned around the services your company provides and the customers you want to reach.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can customers request cleaning quotes or book services online?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We can develop online quotation forms and explore booking functionality based on your requirements. Features may include service selection, location information, preferred appointment dates and enquiry notifications. More advanced scheduling or integration requirements can be discussed during project planning.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign my existing cleaning company website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Chine Digital provides website redesign and development services for businesses seeking to improve an existing website. We can review its content structure, functionality, visual presentation, mobile usability and SEO considerations. Where existing pages have search value, the redesign plan should account for important URLs, content and appropriate redirects to reduce avoidable disruptions.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my website be mobile-friendly and SEO-ready?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our website development approach considers responsive design, logical navigation, relevant content structures and technical search accessibility. The specific SEO work included will depend on your agreed project scope. A technically prepared website provides a useful foundation, while ongoing search performance may require additional optimisation, content development and marketing.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need ongoing SEO after my cleaning website launches?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A new website can provide an improved foundation for organic visibility, but SEO is generally an ongoing activity. For competitive cleaning services, continued improvements may involve reviewing search performance, developing helpful content, maintaining technical website quality and strengthening relevant business information. The right level of ongoing SEO depends on your competition, service areas, goals and budget.',
              },
            },
          ],
        },
      ],
    };

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const tag = document.getElementById(scriptId);
      if (tag) tag.remove();
    };
  }, []);

  const inlineLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-semibold cursor-pointer inline transition-colors';
  const extLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-medium inline-flex items-baseline gap-1 transition-colors';

  const whyWebsiteCards = [
    {
      number: '01',
      icon: ShieldCheck,
      title: 'Build Trust Before Customers Contact You',
      featured: true,
      paragraphs: [
        'Inviting a cleaning company into a home, workplace or commercial property requires confidence.',
        'A professional website provides an opportunity to demonstrate your business identity, explain your services and show potential customers what makes your cleaning company suitable for their requirements.',
        'Your website can feature genuine customer reviews, photographs of completed work, clear service descriptions, business contact information and any relevant qualifications or insurance details that your company can substantiate.',
        'Presenting accurate information helps customers make informed decisions and gives your business a more professional online presence.',
      ],
    },
    {
      number: '02',
      icon: Target,
      title: 'Turn Website Visitors into Cleaning Enquiries',
      featured: false,
      paragraphs: [
        'A website should make it convenient for visitors to take action.',
        'Whether someone needs an urgent bond clean, regular office cleaning or a quotation for a large commercial property, the enquiry process should be straightforward.',
        'Chine Digital designs conversion-focused websites with prominent contact buttons, accessible enquiry forms, clear navigation and strategically placed calls to action.',
        'Our goal is to reduce unnecessary steps between discovering your services and contacting your business.',
      ],
    },
    {
      number: '03',
      icon: Globe,
      title: 'Reduce Your Dependence on Third-Party Platforms',
      featured: false,
      paragraphs: [
        'Social media, referrals and online directories can support customer acquisition. However, maintaining your own professional website gives your cleaning company greater control over how its services, brand and customer information are presented.',
        'A well-structured website provides a central destination for your Google Business Profile, advertising campaigns, social media channels and customer recommendations.',
        'As your business grows, you can expand its content, functionality and marketing capabilities.',
      ],
    },
  ];

  const customDevCards: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: LayoutTemplate,
      title: 'Custom Cleaning Website Design',
      featured: true,
      paragraphs: [
        'Our custom website development services focus on creating professional websites that reflect your brand, target market and operational needs.',
        'We consider your cleaning services, competitive positioning, ideal customers and preferred enquiry process before developing the website structure.',
        'Your website can include branded layouts, professional service sections, image galleries, customer testimonials, contact forms and clearly presented information about your service areas.',
        'We also consider visual hierarchy, readability and navigation to create a straightforward experience for potential customers.',
      ],
    },
    {
      number: '02',
      icon: Smartphone,
      title: 'Mobile-Friendly and Responsive Website Design',
      featured: true,
      paragraphs: [
        'Customers may discover your cleaning company while searching on a mobile phone, tablet or desktop computer.',
        'Your website should provide a consistent experience across these devices.',
        'Our responsive website designs prioritise readable text, accessible menus, properly sized images, convenient contact buttons and forms that are easy to complete on smaller screens.',
        'We also consider technical performance, including image optimisation, efficient coding and page-loading behaviour.',
        <React.Fragment key="speed-link">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation services
          </button>{' '}
          can help identify performance issues that may affect the browsing experience.
        </React.Fragment>,
      ],
    },
    {
      number: '03',
      icon: CalendarCheck,
      title: 'Cleaning Quote Forms and Online Booking Enquiries',
      paragraphs: [
        'A convenient quotation process is particularly important for cleaning businesses.',
        "Depending on your requirements, your website can collect information such as the customer's suburb, property type, cleaning service, approximate property size, preferred appointment date and contact details.",
        'This helps your team receive more useful information before preparing a quotation.',
        'Businesses with suitable operating models can also explore appointment booking systems, calendar integrations and automated enquiry notifications.',
        'The objective is to make requesting a cleaning service easier without overwhelming customers with unnecessary form fields.',
      ],
    },
    {
      number: '04',
      icon: Code2,
      title: 'WordPress and Custom Website Development',
      paragraphs: [
        'Chine Digital offers flexible development options based on the complexity of your project.',
        <React.Fragment key="wp-link">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress website development services
          </button>{' '}
          are suitable for cleaning businesses that want a content management system for updating service information, images and website content.
        </React.Fragment>,
        <React.Fragment key="php-link">
          For companies requiring specialised functionality, we also provide{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP website development
          </button>{' '}
          and custom-built web solutions.
        </React.Fragment>,
        'We recommend technology according to your actual requirements, ongoing management preferences and plans for growth.',
      ],
    },
  ];

  const seoCards: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: FileCheck2,
      title: 'Dedicated Website Pages for Individual Cleaning Services',
      paragraphs: [
        'Customers searching for different cleaning services often have different requirements.',
        'For example, someone looking for commercial office cleaning may need information about cleaning schedules, property access and ongoing service arrangements. A customer searching for end-of-lease cleaning may be more interested in cleaning inclusions, availability and quotation requirements.',
        'We recommend creating dedicated pages for important services your business genuinely provides.',
        'These may include house cleaning, office cleaning, commercial cleaning, end-of-lease cleaning, bond cleaning, carpet cleaning, window cleaning, deep cleaning, pressure cleaning, strata cleaning and post-construction cleaning.',
        'Each page should explain the relevant service, answer common customer questions and make it easy to request a quotation.',
        'This approach creates a more useful website while allowing individual services to target relevant search intent.',
      ],
    },
    {
      number: '02',
      icon: MapPin,
      title: 'Local SEO for Gold Coast Cleaning Companies',
      paragraphs: [
        'Local SEO is especially relevant for cleaning companies serving customers within defined geographical areas.',
        <React.Fragment key="local-seo-link">
          We offer{' '}
          <button
            type="button"
            onClick={() => onNavigate('local-seo')}
            className={inlineLinkClass}
          >
            local SEO services on the Gold Coast
          </button>{' '}
          to support businesses seeking stronger visibility for location-based searches.
        </React.Fragment>,
        'For a cleaning company, this may involve optimising service pages, improving business information consistency, planning useful location content and ensuring important pages are accessible to search engines.',
        'Where appropriate, we can develop location-specific content for genuine service areas such as Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads, Nerang, Coomera and surrounding Gold Coast suburbs.',
        'Location pages should provide relevant information about the services actually available in each area rather than repeat identical content with different suburb names.',
      ],
    },
    {
      number: '03',
      icon: Search,
      title: 'Google Business Profile Optimisation',
      paragraphs: [
        'Your website and Google Business Profile should communicate consistent information about your company.',
        <React.Fragment key="gbp-link">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation services
          </button>{' '}
          focus on accurate business information, appropriate categories, genuine customer reviews and relevant service details.
        </React.Fragment>,
        "We can also help connect your website's service information with your Google Business Profile and wider local search strategy.",
        'For service-area cleaning companies, accurate operating locations and service areas are particularly important.',
        <React.Fragment key="google-official-link">
          Google provides official guidance on{' '}
          <a
            href="https://support.google.com/business/answer/3038177"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>representing a business accurately on Google</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          .
        </React.Fragment>,
      ],
    },
  ];

  const aeoExamples = [
    'What services does a professional cleaning company provide?',
    'How do I request a bond cleaning quote?',
    'Do commercial cleaning companies offer ongoing contracts?',
    'What information is needed for a house cleaning quotation?',
  ];

  const marketingCards: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: TrendingUp,
      title: 'Google Ads and Pay-Per-Click Advertising',
      paragraphs: [
        <React.Fragment key="ppc-link">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-ads')}
            className={inlineLinkClass}
          >
            pay-per-click advertising services
          </button>{' '}
          can help cleaning companies reach prospective customers searching for specific cleaning services.
        </React.Fragment>,
        'Advertising campaigns can direct visitors to dedicated landing pages tailored to services such as office cleaning, bond cleaning or commercial cleaning.',
        'We consider relevant keywords, location targeting, advertisement messaging and enquiry tracking when developing campaign strategies.',
      ],
    },
    {
      number: '02',
      icon: Share2,
      title: 'Social Media Marketing',
      paragraphs: [
        'Cleaning businesses can use social media to communicate their services, share genuine project photographs and maintain customer relationships.',
        <React.Fragment key="smm-link">
          Through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media marketing services
          </button>
          , we help connect your digital channels with your wider brand and website strategy.
        </React.Fragment>,
      ],
    },
    {
      number: '03',
      icon: Megaphone,
      title: 'Conversion-Focused Landing Pages',
      paragraphs: [
        'For businesses advertising individual cleaning services, dedicated landing pages can provide a more focused experience than directing every visitor to a general homepage.',
        <React.Fragment key="lp-link">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing page design services
          </button>{' '}
          can support targeted campaigns with clear service information, relevant trust signals and straightforward enquiry forms.
        </React.Fragment>,
      ],
    },
  ];

  const automationCards: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: Bot,
      title: 'AI Chatbots and Customer Enquiry Assistance',
      paragraphs: [
        <React.Fragment key="chatbot-link">
          Through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbot development services
          </button>
          , cleaning companies can explore automated website assistants designed to respond to common customer questions and collect enquiry details.
        </React.Fragment>,
        'Depending on the system and business requirements, a chatbot may assist with service information, quotation enquiries and customer handovers.',
        'Automated responses should remain accurate, clearly identify the use of AI where appropriate and allow customers to reach a person when required.',
      ],
    },
    {
      number: '02',
      icon: Workflow,
      title: 'Cleaning Business Workflow Automation',
      paragraphs: [
        <React.Fragment key="ai-auto-link">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation solutions
          </button>{' '}
          can support tasks such as enquiry notifications, appointment reminders, customer follow-ups and information routing.
        </React.Fragment>,
        <React.Fragment key="wf-auto-link">
          We also provide{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation services
          </button>{' '}
          for companies seeking to connect their digital systems and reduce repetitive administration.
        </React.Fragment>,
      ],
    },
    {
      number: '03',
      icon: Cpu,
      title: 'CRM, Software and Mobile Application Development',
      paragraphs: [
        'Some cleaning companies require more than a conventional website.',
        'Businesses managing multiple teams, recurring cleaning contracts or complex service schedules may benefit from tailored systems.',
        <React.Fragment key="crm-soft-app-links">
          Chine Digital provides{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software development
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development services
          </button>
          .
        </React.Fragment>,
        'Depending on project requirements, these solutions may support customer records, job allocation, appointment management, staff communication and reporting.',
        <React.Fragment key="ecom-link">
          For cleaning businesses selling equipment or cleaning products, we can also explore{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design
          </button>{' '}
          solutions.
        </React.Fragment>,
      ],
    },
  ];

  const cleaningBusinessTypes = [
    {
      icon: Home,
      title: 'Residential and Domestic Cleaning Companies',
      desc: 'Professional websites for businesses offering regular house cleaning, deep cleaning and household cleaning services.',
    },
    {
      icon: Building2,
      title: 'Commercial and Office Cleaning Contractors',
      desc: 'Websites that present business cleaning capabilities, service arrangements and quotation requirements to commercial clients.',
    },
    {
      icon: KeyRound,
      title: 'Bond and End-of-Lease Cleaning Businesses',
      desc: 'Service-focused websites with clear cleaning inclusions, enquiry forms and information for tenants, landlords and property managers.',
    },
    {
      icon: Sparkles,
      title: 'Carpet and Upholstery Cleaning Services',
      desc: 'Websites featuring dedicated service information, cleaning methods, customer enquiries and genuine project imagery.',
    },
    {
      icon: Globe,
      title: 'Window and Exterior Cleaning Companies',
      desc: 'Mobile-friendly websites that explain property types, service areas and quotation requirements.',
    },
    {
      icon: ShieldCheck,
      title: 'Strata and Property Maintenance Cleaning',
      desc: 'Websites designed to communicate ongoing service capabilities and support enquiries from property managers and commercial clients.',
    },
    {
      icon: CalendarCheck,
      title: 'Short-Stay and Holiday Accommodation Cleaners',
      desc: 'Websites that can support enquiries for recurring turnovers, scheduled cleaning and property-specific requirements.',
    },
  ];

  const processSteps: {
    step: string;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      step: '01',
      title: '1. Understanding Your Cleaning Business',
      paragraphs: [
        'We begin by discussing your cleaning services, ideal customers, service locations, competitors and business objectives.',
        'We identify the information visitors need and determine how your website should help customers request a quotation or contact your team.',
      ],
    },
    {
      step: '02',
      title: '2. Website Planning and Design',
      paragraphs: [
        'We plan the website structure, service pages, navigation and customer enquiry pathways.',
        'Our design approach considers mobile usability, clear content presentation and relevant calls to action.',
        'Where appropriate, we also consider search intent and opportunities for future SEO development.',
      ],
    },
    {
      step: '03',
      title: '3. Custom Development and Testing',
      paragraphs: [
        'Our development process focuses on implementing the agreed design and required functionality.',
        'Before launch, we review important elements such as responsive layouts, contact forms, navigation, technical performance and basic search accessibility.',
      ],
    },
    {
      step: '04',
      title: '4. Website Launch and Ongoing Improvements',
      paragraphs: [
        'Following approval, we prepare the website for launch and review its essential technical configuration.',
        <React.Fragment key="maint-host-links">
          Businesses requiring continued assistance can explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance services
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting solutions
          </button>
          .
        </React.Fragment>,
        'Ongoing SEO, content development and digital marketing can be planned separately according to business objectives.',
      ],
    },
  ];

  const faqs: { q: string; paragraphs: string[] }[] = [
    {
      q: 'How much does cleaning company website design cost on the Gold Coast?',
      paragraphs: [
        "The cost depends on your website's size, design requirements, content, functionality and required integrations.",
        'A straightforward cleaning business website generally requires fewer resources than a customised website with multiple service pages, online booking functionality, payment systems or CRM integrations.',
        'Chine Digital provides quotations based on your specific requirements. Contact us to discuss your project and request a tailored proposal.',
      ],
    },
    {
      q: 'What should a professional cleaning company website include?',
      paragraphs: [
        'A professional cleaning website should clearly present your services, genuine service areas, contact information and enquiry options.',
        'Useful features may include individual cleaning service pages, mobile-friendly navigation, quotation forms, relevant photographs, genuine customer reviews and information about your business.',
        'Additional booking functionality or automated systems can be considered when they provide a practical benefit.',
      ],
    },
    {
      q: 'Can Chine Digital help my cleaning company appear on Google?',
      paragraphs: [
        'Yes. Chine Digital provides website development and SEO services designed to support search visibility.',
        'Our approach can include website structure, technical SEO, relevant content, local SEO and Google Business Profile optimisation.',
        "Search rankings depend on multiple factors, including competition, website quality and Google's systems. Specific positions or enquiry volumes cannot be guaranteed.",
      ],
    },
    {
      q: 'Can my cleaning website appear in Google AI Overviews?',
      paragraphs: [
        "A cleaning website may be eligible to appear as a supporting source in Google AI Overviews when it is indexed and meets Google's applicable search requirements.",
        'We focus on helpful content, accessible website information, clear answers and sound SEO practices to support discoverability.',
        'However, Google determines which sources appear in AI-generated search experiences, and inclusion cannot be guaranteed.',
      ],
    },
    {
      q: 'Do you create websites for residential and commercial cleaning companies?',
      paragraphs: [
        'Yes. Our website design solutions can be tailored to residential cleaning companies, commercial cleaning contractors, bond cleaners, carpet cleaning providers and specialised cleaning businesses.',
        'The website structure and functionality are planned around the services your company provides and the customers you want to reach.',
      ],
    },
    {
      q: 'Can customers request cleaning quotes or book services online?',
      paragraphs: [
        'Yes. We can develop online quotation forms and explore booking functionality based on your requirements.',
        'Features may include service selection, location information, preferred appointment dates and enquiry notifications.',
        'More advanced scheduling or integration requirements can be discussed during project planning.',
      ],
    },
    {
      q: 'Can you redesign my existing cleaning company website?',
      paragraphs: [
        'Yes. Chine Digital provides website redesign and development services for businesses seeking to improve an existing website.',
        'We can review its content structure, functionality, visual presentation, mobile usability and SEO considerations.',
        'Where existing pages have search value, the redesign plan should account for important URLs, content and appropriate redirects to reduce avoidable disruptions.',
      ],
    },
    {
      q: 'Will my website be mobile-friendly and SEO-ready?',
      paragraphs: [
        'Our website development approach considers responsive design, logical navigation, relevant content structures and technical search accessibility.',
        'The specific SEO work included will depend on your agreed project scope.',
        'A technically prepared website provides a useful foundation, while ongoing search performance may require additional optimisation, content development and marketing.',
      ],
    },
    {
      q: 'Do I need ongoing SEO after my cleaning website launches?',
      paragraphs: [
        'A new website can provide an improved foundation for organic visibility, but SEO is generally an ongoing activity.',
        'For competitive cleaning services, continued improvements may involve reviewing search performance, developing helpful content, maintaining technical website quality and strengthening relevant business information.',
        'The right level of ongoing SEO depends on your competition, service areas, goals and budget.',
      ],
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. FUTURISTIC HERO INTRO BAND WITH BACKDROP & SHOWCASE IMAGE
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={cleaningBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/72 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column — Verbatim Hero Introduction */}
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Your cleaning business deserves a professional website that does more than look attractive. It should help potential customers discover your services, understand what you offer, trust your company and confidently request a quote.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                At Chine Digital, we provide professional cleaning company website design on the Gold Coast, combining custom website development, search engine optimisation (SEO), answer engine optimisation (AEO), generative engine optimisation (GEO) and digital marketing.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether you operate a residential cleaning service, commercial cleaning company, bond cleaning business or specialist cleaning operation, we create websites designed around your customers, services and business goals.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                From mobile-friendly designs and dedicated cleaning service pages to online booking enquiries and Google search visibility, our solutions help establish a stronger digital presence and create opportunities for business growth.
              </p>

              <div className="pt-1">
                <p className="text-sm sm:text-base font-semibold text-white border-l-2 border-[#38BDF8] pl-4 py-1">
                  Build a professional online presence. Attract the right customers. Make every enquiry easier.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Website Design Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column — Bespoke Cleaning Web Design Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={cleaningHeroImg}
                    alt="Cleaning Company Website Design Gold Coast on desktop and mobile devices"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Globe className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. PROFESSIONAL CLEANING BUSINESS WEBSITE DESIGN (EDITORIAL SPLIT)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!interiorImgFailed ? (
                  <img
                    src={cleaningInteriorImg}
                    alt="Spotless modern commercial office and residential space representing professional cleaning services"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setInteriorImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <LayoutTemplate className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Professional Cleaning Business Website Design{' '}
                </span>
                <span className="text-[#38BDF8]">
                  That Helps You Attract More Local Customers
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A professionally designed cleaning company website helps prospective customers find your business, understand your cleaning services and take the next step towards booking.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                At Chine Digital, we develop websites specifically around the requirements of service-based businesses. Our approach combines professional design, clear service information, mobile usability, local search optimisation and practical enquiry features.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We understand that customers searching for house cleaning, office cleaning, carpet cleaning or end-of-lease cleaning often want straightforward information before choosing a provider.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                They need to know which services you offer, the locations you cover, how your business operates and how to request an accurate quote.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our Gold Coast website design services focus on presenting this information clearly while helping your cleaning company build credibility and attract relevant enquiries.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We work with cleaning companies throughout the Gold Coast, Queensland, and across Australia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHY YOUR CLEANING COMPANY NEEDS A PROFESSIONAL WEBSITE
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Why Your Cleaning Company </span>
              <span className="text-[#38BDF8]">
                Needs a Professional Website
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {whyWebsiteCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className={`${
                    card.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden`}
                >
                  {card.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div
                    className={
                      card.featured
                        ? 'nexus-icon-box nexus-icon-box-active'
                        : 'nexus-icon-box'
                    }
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>

                  <div className="space-y-3 text-sm text-[#A8B3C7] leading-relaxed">
                    {card.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CUSTOM WEBSITE DESIGN AND DEVELOPMENT FOR CLEANING COMPANIES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Custom Website Design and Development{' '}
              </span>
              <span className="text-[#38BDF8]">for Cleaning Companies</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Every cleaning business operates differently. A domestic cleaning company may need simple booking enquiries, while a commercial cleaning contractor may require detailed quotation forms, industry-specific service pages and ongoing customer management tools.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We tailor website design and functionality to the requirements of your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customDevCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className={`${
                    card.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden`}
                >
                  {card.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div
                    className={
                      card.featured
                        ? 'nexus-icon-box nexus-icon-box-active'
                        : 'nexus-icon-box'
                    }
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>

                  <div className="space-y-3 text-sm text-[#A8B3C7] leading-relaxed">
                    {card.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. SEO-FRIENDLY CLEANING COMPANY WEBSITES DESIGNED FOR GOOGLE SEARCH
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                SEO-Friendly Cleaning Company Websites{' '}
              </span>
              <span className="text-[#38BDF8]">Designed for Google Search</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              A professionally designed website provides an important foundation for digital marketing, but attractive design alone does not guarantee that customers will discover your business.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Search engine optimisation helps search engines understand your website and supports its visibility for relevant customer searches.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Chine Digital combines website development with{' '}
              <button
                type="button"
                onClick={() => onNavigate('seo')}
                className={inlineLinkClass}
              >
                SEO services on the Gold Coast
              </button>{' '}
              to create websites with a logical structure, descriptive content and appropriate technical foundations.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Our approach considers relevant search terms, customer intent, service-specific pages, internal linking, page titles, meta descriptions and mobile usability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {seoCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden border-t-2 border-t-[#38BDF8]"
                >
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>

                  <div className="space-y-3 text-sm text-[#A8B3C7] leading-relaxed">
                    {card.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. AI SEARCH OPTIMISATION FOR CLEANING BUSINESSES – AEO AND GEO
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={cleaningBackdropImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                AI Search Optimisation for Cleaning Businesses –{' '}
              </span>
              <span className="text-[#38BDF8]">AEO and GEO</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Search behaviour continues to evolve as people use traditional search engines and AI-powered tools to research businesses and compare services.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              A cleaning company&apos;s website should communicate its services clearly to both potential customers and search systems.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Chine Digital provides{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className={inlineLinkClass}
              >
                AI search optimisation services
              </button>{' '}
              designed to improve content clarity, website accessibility and the quality of information available about your business.
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] font-medium leading-relaxed">
              Our approach considers three connected areas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pillar 1: SEO */}
            <article className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-4 border-t-2 border-t-[#38BDF8]">
              <div className="nexus-icon-box nexus-icon-box-active">
                <Search className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                Search Engine Optimisation (SEO)
              </h3>
              <p className="text-sm text-[#A8B3C7] leading-relaxed">
                SEO focuses on improving the technical accessibility, relevance and overall quality of your website for traditional search engines.
              </p>
              <p className="text-sm text-[#A8B3C7] leading-relaxed">
                For cleaning businesses, this includes meaningful service pages, helpful local information, descriptive headings, clear navigation and accurate business details.
              </p>
            </article>

            {/* Pillar 2: AEO */}
            <article className="nexus-card-active rounded-3xl p-7 sm:p-8 flex flex-col gap-4 border-t-2 border-t-[#38BDF8]">
              <div className="nexus-icon-box nexus-icon-box-active">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                Answer Engine Optimisation (AEO)
              </h3>
              <p className="text-sm text-[#A8B3C7] leading-relaxed">
                AEO focuses on providing clear, useful answers to questions potential customers ask online.
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                Examples include:
              </p>
              <ul className="space-y-2">
                {aeoExamples.map((example) => (
                  <li
                    key={example}
                    className="flex items-start gap-2.5 text-sm text-[#CBD5E1] bg-[#060A17]/70 border border-white/10 rounded-xl px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-[#A8B3C7] leading-relaxed">
                We structure relevant website content to answer these questions naturally and accurately.
              </p>
            </article>

            {/* Pillar 3: GEO */}
            <article className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-4 border-t-2 border-t-[#38BDF8]">
              <div className="nexus-icon-box nexus-icon-box-active">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                Generative Engine Optimisation (GEO)
              </h3>
              <p className="text-sm text-[#A8B3C7] leading-relaxed">
                GEO is an industry term for improving how clearly a business and its information can be understood and referenced by generative AI systems.
              </p>
              <p className="text-sm text-[#A8B3C7] leading-relaxed">
                Our approach considers understandable service descriptions, consistent company information, useful FAQs, appropriate structured data and genuine supporting evidence.
              </p>
              <p className="text-sm text-[#A8B3C7] leading-relaxed">
                For Google AI Overviews specifically, the foundations remain helpful content, technical accessibility and established SEO practices.
              </p>
            </article>
          </div>

          <div className="nexus-card-active rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/40 text-center max-w-5xl mx-auto">
            <p className="text-sm sm:text-base text-white leading-relaxed">
              No agency can guarantee that a particular cleaning business will appear in an AI-generated answer. However, improving the quality, structure and clarity of your website can support discoverability across relevant search experiences.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. DIGITAL MARKETING FOR CLEANING COMPANIES ON THE GOLD COAST
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Digital Marketing for Cleaning Companies{' '}
              </span>
              <span className="text-[#38BDF8]">on the Gold Coast</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              A professional website works best when supported by an appropriate marketing strategy.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Chine Digital provides{' '}
              <button
                type="button"
                onClick={() => onNavigate('digital-marketing')}
                className={inlineLinkClass}
              >
                digital marketing services on the Gold Coast
              </button>{' '}
              to help businesses connect their websites with relevant customer acquisition channels.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {marketingCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden"
                >
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div className="nexus-icon-box">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>

                  <div className="space-y-3 text-sm text-[#A8B3C7] leading-relaxed">
                    {card.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. AI AUTOMATION AND SMART BUSINESS SOLUTIONS FOR CLEANING COMPANIES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                AI Automation and Smart Business Solutions{' '}
              </span>
              <span className="text-[#38BDF8]">for Cleaning Companies</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              As a cleaning business expands, managing enquiries, staff schedules, customer records and repeat bookings can become increasingly complex.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Chine Digital offers technology solutions that can help businesses explore more efficient ways to manage routine processes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {automationCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden"
                >
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>

                  <div className="space-y-3 text-sm text-[#A8B3C7] leading-relaxed">
                    {card.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. WEBSITE DESIGN FOR DIFFERENT TYPES OF CLEANING BUSINESSES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Website Design for Different Types{' '}
              </span>
              <span className="text-[#38BDF8]">of Cleaning Businesses</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We develop websites around the specific needs of different cleaning service providers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cleaningBusinessTypes.map((item, idx) => {
              const Icon = item.icon;
              const isLastOdd =
                idx === cleaningBusinessTypes.length - 1 &&
                cleaningBusinessTypes.length % 3 === 1;
              return (
                <article
                  key={item.title}
                  className={`nexus-card rounded-2xl p-6 sm:p-7 flex flex-col gap-3.5 ${
                    isLastOdd ? 'md:col-span-2 lg:col-span-3 lg:max-w-2xl lg:mx-auto w-full' : ''
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="nexus-icon-box shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    {/* Single solid color subheading only */}
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm sm:text-base text-[#A8B3C7] max-w-3xl mx-auto leading-relaxed">
            Whether you are launching a new cleaning company or improving an established business, we tailor the website structure to the services you actually provide.
          </p>
        </div>
      </section>

      {/* =====================================================================
          10. OUR CLEANING COMPANY WEBSITE DESIGN PROCESS (4-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Cleaning Company </span>
              <span className="text-[#38BDF8]">Website Design Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-[#38BDF8]/40"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((stage) => (
                <div
                  key={stage.step}
                  className="relative nexus-card rounded-2xl p-6 sm:p-7 flex flex-col gap-4"
                >
                  <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold flex items-center justify-center shadow-md shadow-[#0866FF]/30">
                    {stage.step}
                  </div>
                  <div className="space-y-2.5">
                    {/* Single solid color subheading only */}
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {stage.title}
                    </h3>
                    <div className="space-y-2 text-xs sm:text-sm text-[#A8B3C7] leading-relaxed">
                      {stage.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. WHY CHOOSE CHINE DIGITAL FOR CLEANING COMPANY WEBSITE DESIGN?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Why Choose Chine Digital for{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Cleaning Company Website Design?
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital is a Gold Coast-based web design and digital technology agency established in 2017.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We work with businesses seeking professional websites, practical digital marketing strategies and modern technology solutions.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Rather than treating every website as a standard template project, we focus on understanding the purpose of the website and the requirements of the business behind it.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our services bring together custom website design, WordPress development, PHP development, SEO, local search optimisation, digital marketing, AI solutions and software development.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                This connected approach can be valuable for cleaning companies that want to begin with a professional website and introduce additional functionality as their operations expand.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We prioritise clear communication, relevant recommendations, practical functionality and business-focused website planning.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                You can learn more about our company on our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  About Chine Digital page
                </button>{' '}
                and explore our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  website design portfolio
                </button>
                .
              </p>

              <p className="text-sm sm:text-base text-white font-medium leading-relaxed pt-1">
                Our objective is straightforward: help your cleaning business establish a credible online presence and make it easier for potential customers to enquire about your services.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!studioImgFailed ? (
                  <img
                    src={cleaningStudioImg}
                    alt="Chine Digital Gold Coast web design studio collaborating on a cleaning company website"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Globe className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          12. CLEANING COMPANY WEBSITE DESIGN ACROSS THE GOLD COAST AND AUSTRALIA
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={goldCoastBgImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="nexus-card rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#38BDF8]/30 text-center max-w-5xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Cleaning Company Website Design{' '}
              </span>
              <span className="text-[#38BDF8]">
                Across the Gold Coast and Australia
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              Chine Digital is based on the Gold Coast, Queensland, and provides website design and digital technology services to businesses throughout Australia.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              Our primary market includes cleaning companies operating across Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads, Nerang, Helensvale, Coomera, Palm Beach, Coolangatta and surrounding Gold Coast areas.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              We also support businesses in Brisbane, Sydney, Melbourne, Perth, Adelaide, Canberra and other Australian locations.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              Whether you need a new website, an existing website redesign or a broader digital marketing strategy, our solutions can be tailored to your business requirements.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              For companies with outdated websites, our{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-redesign')}
                className={inlineLinkClass}
              >
                website redesign services
              </button>{' '}
              can help improve design, usability and functionality while considering existing search visibility.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all"
              >
                <span>Get a Website Design Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="tel:0485921955"
                className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>Call 0485 921 955</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          13. FREQUENTLY ASKED QUESTIONS - CLEANING COMPANY WEBSITE DESIGN
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Frequently Asked Questions -{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Cleaning Company Website Design
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `cleaning-faq-panel-${idx}`;
                const buttonId = `cleaning-faq-btn-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'nexus-card-active border-[#38BDF8]/55'
                        : 'nexus-card border-white/10'
                    }`}
                  >
                    {/* Single solid color subheading only */}
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                          {faq.q}
                        </span>
                        <span className="w-8 h-8 rounded-lg bg-[#060A17]/70 border border-white/10 flex items-center justify-center shrink-0 text-[#38BDF8]">
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#A8B3C7] leading-relaxed border-t border-white/10"
                      >
                        <div className="pt-4 space-y-3">
                          {faq.paragraphs.map((p, pIdx) => (
                            <p key={pIdx}>{p}</p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
