import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Home,
  Mail,
  MapPin,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { PageRoute } from '../types';

interface FaqsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

interface FaqItemSpec {
  id: string;
  question: string;
  answerText: string;
  renderAnswer: (helpers: LinkHelpers) => React.ReactNode;
}

interface FaqCategorySpec {
  id: string;
  number: string;
  title: string;
  items: FaqItemSpec[];
}

interface LinkHelpers {
  internal: (href: string, route: PageRoute, label: string) => React.ReactNode;
  quote: (href: string, label: string) => React.ReactNode;
  blog: (href: string, label: string) => React.ReactNode;
  external: (href: string, label: string) => React.ReactNode;
}

const QUOTE_URL = 'https://chinedigital.com.au/get-a-quote/';

const inlineLinkClass =
  'text-[#00D4FF] hover:text-white underline decoration-[#00D4FF]/50 hover:decoration-white underline-offset-4 font-medium transition-colors';

export const FaqsPage: React.FC<FaqsPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(['what-is-chine-digital'])
  );

  const toggleFaqItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const linkHelpers: LinkHelpers = useMemo(
    () => ({
      internal: (href, route, label) => (
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(route);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={inlineLinkClass}
        >
          {label}
        </a>
      ),
      quote: (href, label) => (
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onOpenEstimator();
          }}
          className={inlineLinkClass}
        >
          {label}
        </a>
      ),
      blog: (href, label) => (
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
            window.setTimeout(() => {
              const el = document.getElementById('insights-section');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 140);
          }}
          className={inlineLinkClass}
        >
          {label}
        </a>
      ),
      external: (href, label) => (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={inlineLinkClass}
        >
          {label}
        </a>
      ),
    }),
    [onNavigate, onOpenEstimator]
  );

  const faqCategories = useMemo<FaqCategorySpec[]>(
    () => [
      {
        id: 'about-chine-digital',
        number: '01',
        title: 'About Chine Digital: Your Gold Coast Web Design and Digital Agency',
        items: [
          {
            id: 'what-is-chine-digital',
            question: 'What is Chine Digital?',
            answerText:
              'Chine Digital is a Gold Coast web design and digital technology agency, established in 2017 and based in Carrara, QLD. We build custom websites and online stores, and provide SEO, AI search optimisation, digital marketing, AI automation, custom software and mobile app development. Our focus is helping small and medium-sized businesses look professional online, attract the right customers and turn visitors into enquiries. Learn more about us.',
            renderAnswer: ({ internal }) => (
              <p>
                Chine Digital is a Gold Coast web design and digital technology agency, established
                in 2017 and based in Carrara, QLD. We build custom websites and online stores, and
                provide SEO, AI search optimisation, digital marketing, AI automation, custom
                software and mobile app development. Our focus is helping small and medium-sized
                businesses look professional online, attract the right customers and turn visitors
                into enquiries. Learn more{' '}
                {internal('https://chinedigital.com.au/about-us/', 'about', 'about us')}.
              </p>
            ),
          },
          {
            id: 'where-is-chine-digital-located',
            question: 'Where is Chine Digital located, and which areas do you service?',
            answerText:
              'Our office is at 1 Mitchell Ct, Carrara QLD 4211, in the heart of the Gold Coast. We work with businesses right across the Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Nerang, Burleigh Heads, Varsity Lakes, Coomera, Helensvale and Coolangatta. We also service clients Australia-wide, running meetings by phone or video call so distance is never a barrier.',
            renderAnswer: () => (
              <p>
                Our office is at 1 Mitchell Ct, Carrara QLD 4211, in the heart of the Gold Coast.
                We work with businesses right across the Coast, including Southport, Surfers
                Paradise, Broadbeach, Robina, Nerang, Burleigh Heads, Varsity Lakes, Coomera,
                Helensvale and Coolangatta. We also service clients Australia-wide, running meetings
                by phone or video call so distance is never a barrier.
              </p>
            ),
          },
          {
            id: 'what-services-does-chine-digital-offer',
            question: 'What services does Chine Digital offer?',
            answerText:
              'We are a one-stop digital partner, so you can manage your whole online presence with one team: Websites: website design, website development, redesigns, landing pages and UI/UX design. eCommerce: online store design, Shopify and WooCommerce builds. Marketing: SEO, AI search optimisation, Google Ads and social media marketing. AI: AI solutions, chatbots, AI agents and workflow automation. Software: custom software, web applications and mobile apps.',
            renderAnswer: ({ internal }) => (
              <div className="space-y-3">
                <p>
                  We are a one-stop digital partner, so you can manage your whole online presence
                  with one team:
                </p>
                <ul className="space-y-2 pl-5 list-disc marker:text-[#00D4FF]">
                  <li>
                    <strong className="text-white">Websites:</strong>{' '}
                    {internal(
                      'https://chinedigital.com.au/website-design-gold-coast/',
                      'website-design',
                      'website design'
                    )}
                    ,{' '}
                    {internal(
                      'https://chinedigital.com.au/website-development-gold-coast/',
                      'website-development',
                      'website development'
                    )}
                    ,{' '}
                    {internal(
                      'https://chinedigital.com.au/website-redesign/',
                      'website-redesign',
                      'redesigns'
                    )}
                    ,{' '}
                    {internal(
                      'https://chinedigital.com.au/landing-page-design/',
                      'landing-page-design',
                      'landing pages'
                    )}{' '}
                    and{' '}
                    {internal(
                      'https://chinedigital.com.au/ui-ux-design/',
                      'ui-ux-design',
                      'UI/UX design'
                    )}
                  </li>
                  <li>
                    <strong className="text-white">eCommerce:</strong>{' '}
                    {internal(
                      'https://chinedigital.com.au/ecommerce-website-design/',
                      'ecommerce-website-design',
                      'online store design'
                    )}
                    , Shopify and WooCommerce builds
                  </li>
                  <li>
                    <strong className="text-white">Marketing:</strong>{' '}
                    {internal('https://chinedigital.com.au/seo-Gold-coast/', 'seo', 'SEO')},{' '}
                    {internal(
                      'https://chinedigital.com.au/ai-search-optimisation/',
                      'ai-search-optimisation',
                      'AI search optimisation'
                    )}
                    ,{' '}
                    {internal(
                      'https://chinedigital.com.au/pay-per-click/',
                      'google-ads',
                      'Google Ads'
                    )}{' '}
                    and{' '}
                    {internal(
                      'https://chinedigital.com.au/social-media-marketing/',
                      'social-media-marketing',
                      'social media marketing'
                    )}
                  </li>
                  <li>
                    <strong className="text-white">AI:</strong>{' '}
                    {internal(
                      'https://chinedigital.com.au/ai-solutions/',
                      'ai-solutions',
                      'AI solutions'
                    )}
                    , chatbots, AI agents and workflow automation
                  </li>
                  <li>
                    <strong className="text-white">Software:</strong>{' '}
                    {internal(
                      'https://chinedigital.com.au/custom-software-development/',
                      'custom-software-development',
                      'custom software'
                    )}
                    , web applications and mobile apps
                  </li>
                </ul>
              </div>
            ),
          },
          {
            id: 'why-choose-gold-coast-agency',
            question: 'Why choose a Gold Coast-based agency like Chine Digital?',
            answerText:
              'A local agency understands the Gold Coast market, from tourism and hospitality to trades and property, and can meet you face to face when it matters. Since 2017 we have built websites, marketing and software for businesses on the Gold Coast and around Australia. Because design, development, SEO and AI sit under one roof, your website is built to rank and convert from day one, rather than being fixed later by a second provider.',
            renderAnswer: () => (
              <p>
                A local agency understands the Gold Coast market, from tourism and hospitality to
                trades and property, and can meet you face to face when it matters. Since 2017 we
                have built websites, marketing and software for businesses on the Gold Coast and
                around Australia. Because design, development, SEO and AI sit under one roof, your
                website is built to rank and convert from day one, rather than being fixed later by
                a second provider.
              </p>
            ),
          },
          {
            id: 'outside-gold-coast',
            question: 'Do you work with businesses outside the Gold Coast?',
            answerText:
              "Yes. While the Gold Coast is our home market, we work with clients across Australia. Our portfolio includes businesses in Perth, Brisbane and Geelong, such as Pace Painting, Advance Electrical, Claassen Mechanical, CL Pools and Doug's Fencing, alongside Gold Coast clients like Gold Coast Smart Home Solutions.",
            renderAnswer: () => (
              <p>
                Yes. While the Gold Coast is our home market, we work with clients across Australia.
                Our portfolio includes businesses in Perth, Brisbane and Geelong, such as Pace
                Painting, Advance Electrical, Claassen Mechanical, CL Pools and Doug&apos;s Fencing,
                alongside Gold Coast clients like Gold Coast Smart Home Solutions.
              </p>
            ),
          },
          {
            id: 'examples-of-work',
            question: 'Can I see examples of your work?',
            answerText:
              'Yes. Browse our portfolio to see websites we have designed and built, or read our case studies for more detail on the website, digital marketing and AI-driven marketing work we deliver for clients.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. Browse our{' '}
                {internal('https://chinedigital.com.au/portfolio/', 'portfolio', 'portfolio')} to
                see websites we have designed and built, or read our{' '}
                {internal(
                  'https://chinedigital.com.au/case-studies/',
                  'case-studies',
                  'case studies'
                )}{' '}
                for more detail on the website, digital marketing and AI-driven marketing work we
                deliver for clients.
              </p>
            ),
          },
          {
            id: 'how-to-contact',
            question: 'How do I contact Chine Digital?',
            answerText:
              'Call 0485 921 955, email admin@chinedigital.com.au, or send a message through our contact page. If you already know what you need, the fastest option is to request a quote.',
            renderAnswer: ({ internal, quote }) => (
              <p>
                Call{' '}
                <a href="tel:0485921955" className={inlineLinkClass}>
                  0485 921 955
                </a>
                , email{' '}
                <a href="mailto:admin@chinedigital.com.au" className={inlineLinkClass}>
                  admin@chinedigital.com.au
                </a>
                , or send a message through our{' '}
                {internal('https://chinedigital.com.au/contact/', 'contact', 'contact page')}. If
                you already know what you need, the fastest option is to{' '}
                {quote(QUOTE_URL, 'request a quote')}.
              </p>
            ),
          },
        ],
      },
      {
        id: 'website-design-development',
        number: '02',
        title: 'Website Design & Development FAQs',
        items: [
          {
            id: 'website-cost-gold-coast',
            question: 'How much does a website cost on the Gold Coast?',
            answerText:
              'The cost of a website depends on what it needs to do. The main factors are the number of pages, custom design versus a template, features such as online bookings, payments or integrations, and whether you need copywriting and SEO set-up included. Rather than forcing you into a package, we give you a written, itemised quote after a short discovery chat. Small businesses can start with our small business website design service and scale up as they grow. Get a quote to see exact pricing for your project.',
            renderAnswer: ({ internal, quote }) => (
              <p>
                The cost of a website depends on what it needs to do. The main factors are the
                number of pages, custom design versus a template, features such as online bookings,
                payments or integrations, and whether you need copywriting and SEO set-up included.
                Rather than forcing you into a package, we give you a written, itemised quote after
                a short discovery chat. Small businesses can start with our{' '}
                {internal(
                  'https://chinedigital.com.au/small-business-website-design-gold-coast/',
                  'small-business-website-design',
                  'small business website design'
                )}{' '}
                service and scale up as they grow. {quote(QUOTE_URL, 'Get a quote')} to see exact
                pricing for your project.
              </p>
            ),
          },
          {
            id: 'website-timeline',
            question: 'How long does it take to build a website?',
            answerText:
              'Most small business websites take around four to eight weeks from kick-off to launch. Larger custom builds, web applications and eCommerce stores take longer because there is more to plan, build and test. The biggest factor is usually how quickly content, images and feedback come through. We confirm a realistic timeline in your proposal and keep you updated at every stage.',
            renderAnswer: () => (
              <p>
                Most small business websites take around four to eight weeks from kick-off to
                launch. Larger custom builds, web applications and eCommerce stores take longer
                because there is more to plan, build and test. The biggest factor is usually how
                quickly content, images and feedback come through. We confirm a realistic timeline
                in your proposal and keep you updated at every stage.
              </p>
            ),
          },
          {
            id: 'which-platform',
            question: 'Which platform do you build on: WordPress, PHP or something else?',
            answerText:
              'We choose the platform that suits your goals and budget. WordPress website development is ideal when you want to edit pages, blogs and images yourself. Custom PHP website development suits businesses that need unique functionality, high performance or tight control over their code. For online stores, we recommend Shopify or WooCommerce depending on how you sell. We also work with HTML, CSS, JavaScript, Laravel and React.',
            renderAnswer: ({ internal }) => (
              <p>
                We choose the platform that suits your goals and budget.{' '}
                {internal(
                  'https://chinedigital.com.au/wordpress-website-development/',
                  'wordpress-website-development',
                  'WordPress website development'
                )}{' '}
                is ideal when you want to edit pages, blogs and images yourself.{' '}
                {internal(
                  'https://chinedigital.com.au/php-website-development/',
                  'php-website-development',
                  'Custom PHP website development'
                )}{' '}
                suits businesses that need unique functionality, high performance or tight control
                over their code. For online stores, we recommend Shopify or WooCommerce depending on
                how you sell. We also work with HTML, CSS, JavaScript, Laravel and React.
              </p>
            ),
          },
          {
            id: 'mobile-and-speed',
            question: 'Will my website work on mobile and load quickly?',
            answerText:
              "Yes. Every website we build is responsive, so it works smoothly on phones, tablets and desktops. We build with speed in mind and test against Google's Core Web Vitals, the loading, responsiveness and stability measures Google uses to assess page experience. If your current site is slow, our website speed optimisation service can fix it without a full rebuild.",
            renderAnswer: ({ external, internal }) => (
              <p>
                Yes. Every website we build is responsive, so it works smoothly on phones, tablets
                and desktops. We build with speed in mind and test against Google&apos;s{' '}
                {external('https://web.dev/articles/vitals', 'Core Web Vitals')}, the loading,
                responsiveness and stability measures Google uses to assess page experience. If your
                current site is slow, our{' '}
                {internal(
                  'https://chinedigital.com.au/website-speed-optimisation/',
                  'website-speed-optimisation',
                  'website speed optimisation'
                )}{' '}
                service can fix it without a full rebuild.
              </p>
            ),
          },
          {
            id: 'optimised-for-google-ai',
            question: 'Will my new website be optimised for Google and AI search?',
            answerText:
              'Yes. SEO is built in, not bolted on. Each site includes a logical heading structure, clean URLs, fast load times, image alt text, internal linking, structured data (schema), an XML sitemap and Google Search Console set-up. These foundations help Google and AI tools such as Google AI Overviews understand your business. For ongoing growth, add our SEO services or AI search optimisation.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. SEO is built in, not bolted on. Each site includes a logical heading structure,
                clean URLs, fast load times, image alt text, internal linking, structured data
                (schema), an XML sitemap and Google Search Console set-up. These foundations help
                Google and AI tools such as Google AI Overviews understand your business. For
                ongoing growth, add our{' '}
                {internal('https://chinedigital.com.au/seo-Gold-coast/', 'seo', 'SEO services')} or{' '}
                {internal(
                  'https://chinedigital.com.au/ai-search-optimisation/',
                  'ai-search-optimisation',
                  'AI search optimisation'
                )}
                .
              </p>
            ),
          },
          {
            id: 'redesign-without-losing-rankings',
            question: 'Can you redesign my website without losing my Google rankings?',
            answerText:
              'Yes. A careful website redesign protects the rankings you have already earned. We audit your current pages, keep or improve content that performs, map every changed URL with 301 redirects and check Search Console after launch. Skipping these steps is the most common reason businesses lose traffic after a redesign.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. A careful{' '}
                {internal(
                  'https://chinedigital.com.au/website-redesign/',
                  'website-redesign',
                  'website redesign'
                )}{' '}
                protects the rankings you have already earned. We audit your current pages, keep or
                improve content that performs, map every changed URL with 301 redirects and check
                Search Console after launch. Skipping these steps is the most common reason
                businesses lose traffic after a redesign.
              </p>
            ),
          },
          {
            id: 'update-website-myself',
            question: 'Can I update the website myself after launch?',
            answerText:
              'Yes. If your site is built on WordPress or Shopify, you can update text, images, products and blog posts through an easy dashboard, and we show you how at handover. If you would rather focus on your business, our website maintenance plans cover updates for you.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. If your site is built on WordPress or Shopify, you can update text, images,
                products and blog posts through an easy dashboard, and we show you how at handover.
                If you would rather focus on your business, our{' '}
                {internal(
                  'https://chinedigital.com.au/website-maintenance/',
                  'website-maintenance',
                  'website maintenance'
                )}{' '}
                plans cover updates for you.
              </p>
            ),
          },
          {
            id: 'landing-pages-google-ads',
            question: 'Do you design landing pages for Google Ads and campaigns?',
            answerText:
              'Yes. A focused landing page with one clear offer and call to action usually converts better than sending ad traffic to your home page. Our UI/UX design process makes each page easy to use, so more visitors call, book or enquire.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. A focused{' '}
                {internal(
                  'https://chinedigital.com.au/landing-page-design/',
                  'landing-page-design',
                  'landing page'
                )}{' '}
                with one clear offer and call to action usually converts better than sending ad
                traffic to your home page. Our{' '}
                {internal('https://chinedigital.com.au/ui-ux-design/', 'ui-ux-design', 'UI/UX design')}{' '}
                process makes each page easy to use, so more visitors call, book or enquire.
              </p>
            ),
          },
          {
            id: 'write-website-content',
            question: 'Do you write the website content?',
            answerText:
              'Yes. Our copywriters can write clear, search-friendly content in Australian English that explains your services and encourages visitors to take action. If you prefer to write your own content, we will review it and advise on structure, headings and keywords.',
            renderAnswer: () => (
              <p>
                Yes. Our copywriters can write clear, search-friendly content in Australian English
                that explains your services and encourages visitors to take action. If you prefer to
                write your own content, we will review it and advise on structure, headings and
                keywords.
              </p>
            ),
          },
        ],
      },
      {
        id: 'ecommerce-website-faqs',
        number: '03',
        title: 'eCommerce Website FAQs',
        items: [
          {
            id: 'shopify-or-woocommerce',
            question: 'Shopify or WooCommerce: which is better for my online store?',
            answerText:
              'It depends on how you want to run your store. Shopify is a hosted platform that is quick to launch, secure and easy to manage, which suits most retailers. WooCommerce runs on WordPress and gives you more control over design, content and hosting, which suits businesses that publish a lot of content or need flexible customisation. We explain the trade-offs in plain English and recommend the right fit. See our Shopify website development service for more detail.',
            renderAnswer: ({ internal }) => (
              <p>
                It depends on how you want to run your store. Shopify is a hosted platform that is
                quick to launch, secure and easy to manage, which suits most retailers. WooCommerce
                runs on WordPress and gives you more control over design, content and hosting, which
                suits businesses that publish a lot of content or need flexible customisation. We
                explain the trade-offs in plain English and recommend the right fit. See our{' '}
                {internal(
                  'https://chinedigital.com.au/shopify-website-development/',
                  'shopify-website-development',
                  'Shopify website development'
                )}{' '}
                service for more detail.
              </p>
            ),
          },
          {
            id: 'ecommerce-cost',
            question: 'How much does an eCommerce website cost?',
            answerText:
              'Online store pricing depends on the number of products, the platform, custom design, payment and shipping set-up, and any integrations with inventory, accounting or point-of-sale systems. We provide a clear, itemised quote once we understand your range and how you sell. Explore our eCommerce website design service or request a quote.',
            renderAnswer: ({ internal, quote }) => (
              <p>
                Online store pricing depends on the number of products, the platform, custom design,
                payment and shipping set-up, and any integrations with inventory, accounting or
                point-of-sale systems. We provide a clear, itemised quote once we understand your
                range and how you sell. Explore our{' '}
                {internal(
                  'https://chinedigital.com.au/ecommerce-website-design/',
                  'ecommerce-website-design',
                  'eCommerce website design'
                )}{' '}
                service or {quote(QUOTE_URL, 'request a quote')}.
              </p>
            ),
          },
          {
            id: 'custom-ecommerce-websites',
            question: 'Do you build custom eCommerce websites?',
            answerText:
              'Yes. When an off-the-shelf platform cannot handle your pricing rules, product configurators, trade portals or B2B ordering, we build a tailored solution. Our custom eCommerce development service delivers a store designed around your business processes rather than the limits of a template.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. When an off-the-shelf platform cannot handle your pricing rules, product
                configurators, trade portals or B2B ordering, we build a tailored solution. Our{' '}
                {internal(
                  'https://chinedigital.com.au/custom-ecommerce-development/',
                  'custom-ecommerce-development',
                  'custom eCommerce development'
                )}{' '}
                service delivers a store designed around your business processes rather than the
                limits of a template.
              </p>
            ),
          },
          {
            id: 'australian-payments-shipping',
            question: 'Can you set up payments and shipping for Australian customers?',
            answerText:
              'Yes. We set up secure checkout with popular payment options such as Stripe, PayPal and buy-now-pay-later services where your platform supports them, plus GST settings and shipping rules that suit Australian delivery. We test the full checkout before launch so customers can buy without friction.',
            renderAnswer: () => (
              <p>
                Yes. We set up secure checkout with popular payment options such as Stripe, PayPal
                and buy-now-pay-later services where your platform supports them, plus GST settings
                and shipping rules that suit Australian delivery. We test the full checkout before
                launch so customers can buy without friction.
              </p>
            ),
          },
          {
            id: 'migrate-existing-store',
            question: 'Can you move my existing online store to a new platform?',
            answerText:
              'Yes. We can migrate products, categories, customers and, where the platforms allow it, order history. We also map old product and category URLs to the new ones with 301 redirects, so you keep the search visibility your store has already earned.',
            renderAnswer: () => (
              <p>
                Yes. We can migrate products, categories, customers and, where the platforms allow
                it, order history. We also map old product and category URLs to the new ones with
                301 redirects, so you keep the search visibility your store has already earned.
              </p>
            ),
          },
          {
            id: 'more-sales-from-google',
            question: 'How do I get more sales from Google for my online store?',
            answerText:
              'Start with eCommerce SEO: optimised category and product pages, product schema, fast load times and unique product descriptions rather than manufacturer copy. Connecting your store to Google Merchant Center also helps your products appear across Google, including in Shopping results and AI-powered answers.',
            renderAnswer: ({ internal }) => (
              <p>
                Start with{' '}
                {internal(
                  'https://chinedigital.com.au/ecommerce-seo/',
                  'ecommerce-seo',
                  'eCommerce SEO'
                )}
                : optimised category and product pages, product schema, fast load times and unique
                product descriptions rather than manufacturer copy. Connecting your store to Google
                Merchant Center also helps your products appear across Google, including in
                Shopping results and AI-powered answers.
              </p>
            ),
          },
        ],
      },
      {
        id: 'seo-local-seo-ai-search',
        number: '04',
        title: 'SEO, Local SEO & AI Search Optimisation FAQs',
        items: [
          {
            id: 'what-is-seo',
            question: 'What is SEO and how can it help my Gold Coast business?',
            answerText:
              'SEO (search engine optimisation) is the process of improving your website so it appears higher in Google when people search for what you offer. Better visibility means more of the right visitors, calls and enquiries without paying for every click. Our Gold Coast SEO services cover technical fixes, on-page optimisation, content and local search, all tailored to the searches your customers actually use.',
            renderAnswer: ({ internal }) => (
              <p>
                SEO (search engine optimisation) is the process of improving your website so it
                appears higher in Google when people search for what you offer. Better visibility
                means more of the right visitors, calls and enquiries without paying for every
                click. Our{' '}
                {internal(
                  'https://chinedigital.com.au/seo-Gold-coast/',
                  'seo',
                  'Gold Coast SEO services'
                )}{' '}
                cover technical fixes, on-page optimisation, content and local search, all tailored
                to the searches your customers actually use.
              </p>
            ),
          },
          {
            id: 'how-long-seo-takes',
            question: 'How long does SEO take to work?',
            answerText:
              'SEO is a long-term investment rather than an instant switch. Quick wins, such as fixing technical errors or completing your Google Business Profile, can show within weeks. Ranking for competitive terms like "plumber Gold Coast" usually takes several months of consistent work. Timing depends on your competition, your website\'s current condition and how regularly new content is published. Google itself suggests asking any SEO provider what results they expect and in what timeframe, and we answer that clearly before you start.',
            renderAnswer: () => (
              <p>
                SEO is a long-term investment rather than an instant switch. Quick wins, such as
                fixing technical errors or completing your Google Business Profile, can show within
                weeks. Ranking for competitive terms like &quot;plumber Gold Coast&quot; usually
                takes several months of consistent work. Timing depends on your competition, your
                website&apos;s current condition and how regularly new content is published. Google
                itself suggests asking any SEO provider what results they expect and in what
                timeframe, and we answer that clearly before you start.
              </p>
            ),
          },
          {
            id: 'guarantee-number-one',
            question: 'Can you guarantee a number one ranking on Google?',
            answerText:
              "No, and you should be wary of anyone who does. Google's own guidance on hiring an SEO states that no one can guarantee a #1 ranking. What we can promise is ethical, transparent work that follows Google Search Essentials, clear reporting, and a strategy focused on the rankings and enquiries that matter to your business.",
            renderAnswer: ({ external }) => (
              <p>
                No, and you should be wary of anyone who does. Google&apos;s own guidance on{' '}
                {external(
                  'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
                  'hiring an SEO'
                )}{' '}
                states that no one can guarantee a #1 ranking. What we can promise is ethical,
                transparent work that follows Google Search Essentials, clear reporting, and a
                strategy focused on the rankings and enquiries that matter to your business.
              </p>
            ),
          },
          {
            id: 'what-is-local-seo',
            question: 'What is local SEO, and why does it matter on the Gold Coast?',
            answerText:
              'Local SEO helps your business appear when people nearby search for your service, such as "electrician Robina" or "cafe near Burleigh". These searches show the Google map pack and Business Profiles above normal results, so they often bring the highest-intent enquiries. Our local SEO Gold Coast service covers your Business Profile, suburb and service pages, local citations, reviews and consistent business details across the web.',
            renderAnswer: ({ internal }) => (
              <p>
                Local SEO helps your business appear when people nearby search for your service,
                such as &quot;electrician Robina&quot; or &quot;cafe near Burleigh&quot;. These
                searches show the Google map pack and Business Profiles above normal results, so
                they often bring the highest-intent enquiries. Our{' '}
                {internal(
                  'https://chinedigital.com.au/local-seo-gold-coast/',
                  'local-seo',
                  'local SEO Gold Coast'
                )}{' '}
                service covers your Business Profile, suburb and service pages, local citations,
                reviews and consistent business details across the web.
              </p>
            ),
          },
          {
            id: 'show-up-google-maps',
            question: 'How do I get my business to show up on Google Maps?',
            answerText:
              "Start with a verified, complete and active Google Business Profile. Google says local results are based mainly on relevance, distance and prominence, and that reviews and accurate business details help (see Google's local ranking tips). Our Google Business Profile optimisation service sets up categories, services, photos, posts and review processes so your profile works as hard as your website.",
            renderAnswer: ({ external, internal }) => (
              <p>
                Start with a verified, complete and active Google Business Profile. Google says
                local results are based mainly on relevance, distance and prominence, and that
                reviews and accurate business details help (
                {external(
                  'https://support.google.com/business/answer/7091',
                  "see Google's local ranking tips"
                )}
                ). Our{' '}
                {internal(
                  'https://chinedigital.com.au/google-business-profile-optimisation/',
                  'google-business-profile',
                  'Google Business Profile optimisation'
                )}{' '}
                service sets up categories, services, photos, posts and review processes so your
                profile works as hard as your website.
              </p>
            ),
          },
          {
            id: 'ai-search-aeo-geo',
            question: 'What is AI search optimisation, AEO and GEO?',
            answerText:
              'AI search optimisation helps your business be found, understood and cited by AI-powered search, including Google AI Overviews, Google AI Mode, ChatGPT, Gemini and Perplexity. AEO (answer engine optimisation) focuses on giving clear, direct answers to customer questions. GEO (generative engine optimisation) focuses on making your brand a trusted source that AI tools mention. Our AI search optimisation service builds on strong SEO foundations, because AI search draws on the same signals.',
            renderAnswer: ({ internal }) => (
              <p>
                AI search optimisation helps your business be found, understood and cited by
                AI-powered search, including Google AI Overviews, Google AI Mode, ChatGPT, Gemini
                and Perplexity. AEO (answer engine optimisation) focuses on giving clear, direct
                answers to customer questions. GEO (generative engine optimisation) focuses on making
                your brand a trusted source that AI tools mention. Our{' '}
                {internal(
                  'https://chinedigital.com.au/ai-search-optimisation/',
                  'ai-search-optimisation',
                  'AI search optimisation'
                )}{' '}
                service builds on strong SEO foundations, because AI search draws on the same
                signals.
              </p>
            ),
          },
          {
            id: 'appear-google-ai-overviews',
            question: 'How can my business appear in Google AI Overviews?',
            answerText:
              'Google states there are no extra requirements or special optimisations needed to appear in AI Overviews or AI Mode: the same SEO best practices apply (Google: AI features and your website). In practice, that means your pages must be indexed and crawlable, answer real customer questions clearly, show genuine expertise, load quickly and link logically to each other. For local services, a well-maintained Google Business Profile also helps your business appear in AI responses.',
            renderAnswer: ({ external }) => (
              <p>
                Google states there are no extra requirements or special optimisations needed to
                appear in AI Overviews or AI Mode: the same SEO best practices apply (
                {external(
                  'https://developers.google.com/search/docs/appearance/ai-features',
                  'Google: AI features and your website'
                )}
                ). In practice, that means your pages must be indexed and crawlable, answer real
                customer questions clearly, show genuine expertise, load quickly and link logically
                to each other. For local services, a well-maintained Google Business Profile also
                helps your business appear in AI responses.
              </p>
            ),
          },
          {
            id: 'llms-txt-file',
            question: 'Do I need an llms.txt file or special AI markup?',
            answerText:
              "Not for Google. Google's guidance says llms.txt files and special AI markup are not used by Google Search and are not needed to appear in its AI features. Structured data is still worth adding because it helps search engines understand your business. Other AI platforms may treat these files differently, so we focus first on the fundamentals that help everywhere: helpful content, clear site structure and consistent business information.",
            renderAnswer: () => (
              <p>
                Not for Google. Google&apos;s guidance says llms.txt files and special AI markup are
                not used by Google Search and are not needed to appear in its AI features.
                Structured data is still worth adding because it helps search engines understand
                your business. Other AI platforms may treat these files differently, so we focus
                first on the fundamentals that help everywhere: helpful content, clear site
                structure and consistent business information.
              </p>
            ),
          },
          {
            id: 'measure-seo-results',
            question: 'How do you measure SEO and AI search results?',
            answerText:
              'We track what affects your bottom line: rankings for your target keywords, organic traffic, Google Business Profile calls and direction requests, and, most importantly, enquiries and sales. We use Google Search Console and Google Analytics, which include visits that come through AI Overviews and AI Mode, and we report in plain English so you always know what your investment is delivering.',
            renderAnswer: () => (
              <p>
                We track what affects your bottom line: rankings for your target keywords, organic
                traffic, Google Business Profile calls and direction requests, and, most importantly,
                enquiries and sales. We use Google Search Console and Google Analytics, which
                include visits that come through AI Overviews and AI Mode, and we report in plain
                English so you always know what your investment is delivering.
              </p>
            ),
          },
        ],
      },
      {
        id: 'digital-marketing-faqs',
        number: '05',
        title: 'Digital Marketing FAQs',
        items: [
          {
            id: 'what-does-digital-marketing-agency-do',
            question: 'What does a digital marketing agency do for a small business?',
            answerText:
              'A digital marketing agency helps you reach more of the right customers online and turn them into enquiries. That can include SEO, Google Ads, social media, email, content and conversion improvements to your website. Our digital marketing Gold Coast service starts with your goals and budget, then focuses on the channels most likely to bring a return for your type of business.',
            renderAnswer: ({ internal }) => (
              <p>
                A digital marketing agency helps you reach more of the right customers online and
                turn them into enquiries. That can include SEO, Google Ads, social media, email,
                content and conversion improvements to your website. Our{' '}
                {internal(
                  'https://chinedigital.com.au/digital-marketing-Gold-coast/',
                  'digital-marketing',
                  'digital marketing Gold Coast'
                )}{' '}
                service starts with your goals and budget, then focuses on the channels most likely
                to bring a return for your type of business.
              </p>
            ),
          },
          {
            id: 'seo-or-google-ads',
            question: 'Should I invest in SEO or Google Ads?',
            answerText:
              'Often both, used for different jobs. Google Ads can put you at the top of search results almost immediately, which suits new businesses, promotions and seasonal demand, but traffic stops when the budget stops. SEO takes longer to build but keeps delivering enquiries without paying per click. Many businesses run pay-per-click advertising for fast leads while SEO builds long-term visibility.',
            renderAnswer: ({ internal }) => (
              <p>
                Often both, used for different jobs. Google Ads can put you at the top of search
                results almost immediately, which suits new businesses, promotions and seasonal
                demand, but traffic stops when the budget stops. SEO takes longer to build but keeps
                delivering enquiries without paying per click. Many businesses run{' '}
                {internal(
                  'https://chinedigital.com.au/pay-per-click/',
                  'google-ads',
                  'pay-per-click advertising'
                )}{' '}
                for fast leads while SEO builds long-term visibility.
              </p>
            ),
          },
          {
            id: 'google-ads-budget',
            question: 'How much should I spend on Google Ads?',
            answerText:
              'It depends on your industry, location and how many leads you need. Cost per click varies widely between industries, so we research your keywords and competitors first, then recommend a starting budget you are comfortable with. Once campaigns are running, we refine targeting, keywords and landing pages so more of your budget turns into real enquiries.',
            renderAnswer: () => (
              <p>
                It depends on your industry, location and how many leads you need. Cost per click
                varies widely between industries, so we research your keywords and competitors first,
                then recommend a starting budget you are comfortable with. Once campaigns are
                running, we refine targeting, keywords and landing pages so more of your budget turns
                into real enquiries.
              </p>
            ),
          },
          {
            id: 'which-social-media-platforms',
            question: 'Which social media platforms should my business be on?',
            answerText:
              'The platforms your customers actually use. Facebook and Instagram suit most local and consumer businesses, LinkedIn suits professional and B2B services, and video platforms help businesses that can show their work. Our social media marketing service helps you choose, plan content and run paid campaigns that support your wider marketing goals.',
            renderAnswer: ({ internal }) => (
              <p>
                The platforms your customers actually use. Facebook and Instagram suit most local and
                consumer businesses, LinkedIn suits professional and B2B services, and video
                platforms help businesses that can show their work. Our{' '}
                {internal(
                  'https://chinedigital.com.au/social-media-marketing/',
                  'social-media-marketing',
                  'social media marketing'
                )}{' '}
                service helps you choose, plan content and run paid campaigns that support your
                wider marketing goals.
              </p>
            ),
          },
          {
            id: 'what-is-ai-driven-marketing',
            question: 'What is AI-driven marketing?',
            answerText:
              'AI-driven marketing uses artificial intelligence to work faster and smarter: analysing campaign data, finding patterns in customer behaviour, testing ad and content variations, and automating follow-up with new leads. AI supports the work rather than replacing human judgement, so every campaign is still planned, reviewed and refined by our team. It is part of the website and digital marketing work we deliver for clients across Australia.',
            renderAnswer: () => (
              <p>
                AI-driven marketing uses artificial intelligence to work faster and smarter:
                analysing campaign data, finding patterns in customer behaviour, testing ad and
                content variations, and automating follow-up with new leads. AI supports the work
                rather than replacing human judgement, so every campaign is still planned, reviewed
                and refined by our team. It is part of the website and digital marketing work we
                deliver for clients across Australia.
              </p>
            ),
          },
        ],
      },
      {
        id: 'ai-solutions-automation',
        number: '06',
        title: 'AI Solutions & Business Automation FAQs',
        items: [
          {
            id: 'how-ai-helps-small-business',
            question: 'How can AI help my small business?',
            answerText:
              'AI can take repetitive work off your plate and help you respond to customers faster. Common examples include answering enquiries after hours, qualifying leads, drafting quotes and emails, summarising documents and moving data between systems automatically. Our AI solutions start by finding the tasks that cost you the most time, then applying AI where it delivers a practical, measurable benefit.',
            renderAnswer: ({ internal }) => (
              <p>
                AI can take repetitive work off your plate and help you respond to customers faster.
                Common examples include answering enquiries after hours, qualifying leads, drafting
                quotes and emails, summarising documents and moving data between systems
                automatically. Our{' '}
                {internal('https://chinedigital.com.au/ai-solutions/', 'ai-solutions', 'AI solutions')}{' '}
                start by finding the tasks that cost you the most time, then applying AI where it
                delivers a practical, measurable benefit.
              </p>
            ),
          },
          {
            id: 'what-tasks-can-be-automated',
            question: 'What business tasks can be automated with AI?',
            answerText:
              'Most rule-based, repetitive tasks can be automated. Examples include sending new web enquiries straight into your CRM, booking confirmations and reminders, invoice and payment follow-ups, job scheduling, reporting and social media publishing. Our AI automation and business workflow automation services connect the tools you already use so work flows without manual copying and pasting.',
            renderAnswer: ({ internal }) => (
              <p>
                Most rule-based, repetitive tasks can be automated. Examples include sending new web
                enquiries straight into your CRM, booking confirmations and reminders, invoice and
                payment follow-ups, job scheduling, reporting and social media publishing. Our{' '}
                {internal(
                  'https://chinedigital.com.au/ai-automation/',
                  'ai-automation',
                  'AI automation'
                )}{' '}
                and{' '}
                {internal(
                  'https://chinedigital.com.au/business-workflow-automation/',
                  'business-workflow-automation',
                  'business workflow automation'
                )}{' '}
                services connect the tools you already use so work flows without manual copying and
                pasting.
              </p>
            ),
          },
          {
            id: 'ai-chatbot-24-7',
            question: 'Can an AI chatbot answer customer enquiries on my website 24/7?',
            answerText:
              'Yes. A well-trained AI chatbot can answer common questions, collect contact details, qualify leads and book appointments at any hour, then hand over to your team when a person is needed. We train it on your own services, pricing rules and FAQs so answers stay accurate and on-brand. Learn more about our AI chatbot development.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. A well-trained AI chatbot can answer common questions, collect contact details,
                qualify leads and book appointments at any hour, then hand over to your team when a
                person is needed. We train it on your own services, pricing rules and FAQs so
                answers stay accurate and on-brand. Learn more about our{' '}
                {internal(
                  'https://chinedigital.com.au/ai-chatbot-development/',
                  'ai-chatbot-development',
                  'AI chatbot development'
                )}
                .
              </p>
            ),
          },
          {
            id: 'ai-chatbot-vs-agent',
            question: 'What is the difference between an AI chatbot and an AI agent?',
            answerText:
              'A chatbot mainly holds conversations and answers questions. An AI agent can also take actions, such as checking availability, updating records, creating tasks or triggering workflows across your systems, within the limits you set. Agents suit businesses that want AI to complete multi-step processes, not just reply. See our AI agent development service.',
            renderAnswer: ({ internal }) => (
              <p>
                A chatbot mainly holds conversations and answers questions. An AI agent can also take
                actions, such as checking availability, updating records, creating tasks or
                triggering workflows across your systems, within the limits you set. Agents suit
                businesses that want AI to complete multi-step processes, not just reply. See our{' '}
                {internal(
                  'https://chinedigital.com.au/ai-agent-development/',
                  'ai-agent-development',
                  'AI agent development'
                )}{' '}
                service.
              </p>
            ),
          },
          {
            id: 'what-is-ai-business-assistant',
            question: 'What is an AI business assistant?',
            answerText:
              'An AI business assistant is a secure, private tool that helps you and your team work faster, for example by drafting emails, summarising meetings, searching internal documents or preparing reports using your business information. Our AI business assistants are set up around your workflows and access permissions.',
            renderAnswer: ({ internal }) => (
              <p>
                An AI business assistant is a secure, private tool that helps you and your team work
                faster, for example by drafting emails, summarising meetings, searching internal
                documents or preparing reports using your business information. Our{' '}
                {internal(
                  'https://chinedigital.com.au/ai-business-assistants/',
                  'ai-business-assistants',
                  'AI business assistants'
                )}{' '}
                are set up around your workflows and access permissions.
              </p>
            ),
          },
          {
            id: 'is-ai-safe-customer-data',
            question: 'Is AI safe to use with my customer data?',
            answerText:
              'It can be, when it is set up properly. Australian privacy law still applies when you use AI with personal information, and the OAIC has published guidance on privacy and commercially available AI products. We help you choose suitable tools, limit what data AI can access, and keep a person in the loop for important decisions.',
            renderAnswer: ({ external }) => (
              <p>
                It can be, when it is set up properly. Australian privacy law still applies when you
                use AI with personal information, and the OAIC has published{' '}
                {external(
                  'https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products',
                  'guidance on privacy and commercially available AI products'
                )}
                . We help you choose suitable tools, limit what data AI can access, and keep a person
                in the loop for important decisions.
              </p>
            ),
          },
          {
            id: 'ai-automation-cost',
            question: 'How much does AI automation cost?',
            answerText:
              'Cost depends on the number of processes, the tools involved and how much custom development is needed. We usually recommend starting with one high-value process, measuring the time saved, then expanding. Request a quote and we will scope a practical first step for your business.',
            renderAnswer: ({ quote }) => (
              <p>
                Cost depends on the number of processes, the tools involved and how much custom
                development is needed. We usually recommend starting with one high-value process,
                measuring the time saved, then expanding. {quote(QUOTE_URL, 'Request a quote')} and
                we will scope a practical first step for your business.
              </p>
            ),
          },
        ],
      },
      {
        id: 'custom-software-web-mobile-apps',
        number: '07',
        title: 'Custom Software, Web App & Mobile App FAQs',
        items: [
          {
            id: 'custom-vs-off-the-shelf',
            question: 'Do I need custom software, or will off-the-shelf software do?',
            answerText:
              'Off-the-shelf software is a good starting point when it fits how you work. Custom software makes sense when you are paying for several tools that do not talk to each other, relying on spreadsheets and manual workarounds, or need a feature no product offers. Our custom software development service builds systems around your processes, so your team works faster with fewer errors.',
            renderAnswer: ({ internal }) => (
              <p>
                Off-the-shelf software is a good starting point when it fits how you work. Custom
                software makes sense when you are paying for several tools that do not talk to each
                other, relying on spreadsheets and manual workarounds, or need a feature no product
                offers. Our{' '}
                {internal(
                  'https://chinedigital.com.au/custom-software-development/',
                  'custom-software-development',
                  'custom software development'
                )}{' '}
                service builds systems around your processes, so your team works faster with fewer
                errors.
              </p>
            ),
          },
          {
            id: 'what-is-web-application',
            question: 'What is a web application, and how is it different from a website?',
            answerText:
              'A website mainly presents information, while a web application lets users do things: log in, manage bookings, submit jobs, track orders or view dashboards. Web apps run in a browser, so there is nothing to install. See our web application development service for examples of what we build.',
            renderAnswer: ({ internal }) => (
              <p>
                A website mainly presents information, while a web application lets users do things:
                log in, manage bookings, submit jobs, track orders or view dashboards. Web apps run
                in a browser, so there is nothing to install. See our{' '}
                {internal(
                  'https://chinedigital.com.au/web-application-development/',
                  'web-application-development',
                  'web application development'
                )}{' '}
                service for examples of what we build.
              </p>
            ),
          },
          {
            id: 'mobile-apps-iphone-android',
            question: 'Do you build mobile apps for iPhone and Android?',
            answerText:
              'Yes. We design and develop mobile apps for both iOS and Android, from customer-facing booking and loyalty apps to internal apps for field staff. We plan features, design the interface, build, test and help you publish to the App Store and Google Play. Learn more about our mobile app development.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. We design and develop mobile apps for both iOS and Android, from
                customer-facing booking and loyalty apps to internal apps for field staff. We plan
                features, design the interface, build, test and help you publish to the App Store
                and Google Play. Learn more about our{' '}
                {internal(
                  'https://chinedigital.com.au/mobile-app-development/',
                  'mobile-app-development',
                  'mobile app development'
                )}
                .
              </p>
            ),
          },
          {
            id: 'custom-crm',
            question: 'Can you build a custom CRM for my business?',
            answerText:
              'Yes. A custom CRM is built around your sales and service process, tracking leads, quotes, jobs, customers and follow-ups in one place without paying for features you never use. It can also connect to your website forms, email and accounting software. Explore our CRM software development service.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. A custom CRM is built around your sales and service process, tracking leads,
                quotes, jobs, customers and follow-ups in one place without paying for features you
                never use. It can also connect to your website forms, email and accounting software.
                Explore our{' '}
                {internal(
                  'https://chinedigital.com.au/crm-software-development/',
                  'crm-software-development',
                  'CRM software development'
                )}{' '}
                service.
              </p>
            ),
          },
          {
            id: 'business-management-software-types',
            question: 'What kind of business management software do you build?',
            answerText:
              'We build software for bookings and scheduling, billing and invoicing, inventory, staff and job management, and industry-specific systems such as restaurant and school management. Each system is designed to replace manual admin with one reliable platform. See our business management software page.',
            renderAnswer: ({ internal }) => (
              <p>
                We build software for bookings and scheduling, billing and invoicing, inventory,
                staff and job management, and industry-specific systems such as restaurant and
                school management. Each system is designed to replace manual admin with one
                reliable platform. See our{' '}
                {internal(
                  'https://chinedigital.com.au/business-management-software/',
                  'business-management-software',
                  'business management software'
                )}{' '}
                page.
              </p>
            ),
          },
          {
            id: 'connect-existing-tools-api',
            question: 'Can you connect my website and software to the tools I already use?',
            answerText:
              'Yes. Through API integration we connect systems such as accounting software, payment gateways, CRMs, booking platforms, email marketing tools and Google Workspace, so data moves automatically and your team stops entering the same information twice.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. Through{' '}
                {internal(
                  'https://chinedigital.com.au/api-integration/',
                  'api-integration',
                  'API integration'
                )}{' '}
                we connect systems such as accounting software, payment gateways, CRMs, booking
                platforms, email marketing tools and Google Workspace, so data moves automatically
                and your team stops entering the same information twice.
              </p>
            ),
          },
          {
            id: 'build-saas-product',
            question: 'Can you build a SaaS product?',
            answerText:
              'Yes. If you have an idea for software you want to sell on a subscription basis, our SaaS development service covers product planning, user accounts and permissions, subscription billing, secure hosting and a roadmap for adding features after launch.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. If you have an idea for software you want to sell on a subscription basis, our{' '}
                {internal(
                  'https://chinedigital.com.au/saas-development/',
                  'saas-development',
                  'SaaS development'
                )}{' '}
                service covers product planning, user accounts and permissions, subscription
                billing, secure hosting and a roadmap for adding features after launch.
              </p>
            ),
          },
        ],
      },
      {
        id: 'industries-we-serve',
        number: '08',
        title: 'Industries We Serve FAQs',
        items: [
          {
            id: 'which-industries',
            question: 'Which industries does Chine Digital work with?',
            answerText:
              'We work with service businesses, retailers and growing companies across many sectors. Popular industries include tradies, construction, cleaning, healthcare, restaurants and cafes, real estate, retail, fitness, tourism and removalists. See all industries we serve.',
            renderAnswer: ({ internal }) => (
              <p>
                We work with service businesses, retailers and growing companies across many
                sectors. Popular industries include{' '}
                {internal(
                  'https://chinedigital.com.au/industries/tradies/',
                  'industries-tradies',
                  'tradies'
                )}
                ,{' '}
                {internal(
                  'https://chinedigital.com.au/industries/construction/',
                  'industries-construction',
                  'construction'
                )}
                ,{' '}
                {internal(
                  'https://chinedigital.com.au/industries/cleaning/',
                  'industries-cleaning',
                  'cleaning'
                )}
                ,{' '}
                {internal(
                  'https://chinedigital.com.au/industries/healthcare/',
                  'industries-healthcare',
                  'healthcare'
                )}
                ,{' '}
                {internal(
                  'https://chinedigital.com.au/industries/restaurants/',
                  'industries-restaurant',
                  'restaurants and cafes'
                )}
                ,{' '}
                {internal(
                  'https://chinedigital.com.au/industries/real-estate/',
                  'industries-real-estate',
                  'real estate'
                )}
                ,{' '}
                {internal(
                  'https://chinedigital.com.au/industries/retail/',
                  'industries-retail',
                  'retail'
                )}
                ,{' '}
                {internal(
                  'https://chinedigital.com.au/industries/fitness/',
                  'industries-fitness',
                  'fitness'
                )}
                ,{' '}
                {internal(
                  'https://chinedigital.com.au/industries/tourism/',
                  'industries-tourism',
                  'tourism'
                )}{' '}
                and{' '}
                {internal(
                  'https://chinedigital.com.au/industries/removalist/',
                  'industries-removalist',
                  'removalists'
                )}
                . See all{' '}
                {internal(
                  'https://chinedigital.com.au/industries/',
                  'service-industries',
                  'industries we serve'
                )}
                .
              </p>
            ),
          },
          {
            id: 'websites-marketing-for-tradies',
            question: 'Do you build websites and run marketing for tradies?',
            answerText:
              "Yes, trades and home services are a big part of our work. Our portfolio includes painters, electricians, mechanics, fencers and pool builders, including Pace Painting, Advance Electrical, Claassen Mechanical, Doug's Fencing and CL Pools. Trade websites need clear service and suburb pages, fast mobile load times, click-to-call buttons, reviews and strong local SEO so customers can find you and call quickly.",
            renderAnswer: () => (
              <p>
                Yes, trades and home services are a big part of our work. Our portfolio includes
                painters, electricians, mechanics, fencers and pool builders, including Pace
                Painting, Advance Electrical, Claassen Mechanical, Doug&apos;s Fencing and CL
                Pools. Trade websites need clear service and suburb pages, fast mobile load times,
                click-to-call buttons, reviews and strong local SEO so customers can find you and
                call quickly.
              </p>
            ),
          },
          {
            id: 'construction-companies',
            question: 'Can you help construction companies win bigger projects online?',
            answerText:
              'Yes. Builders and construction firms need a website that shows capability and builds trust: project galleries, capability statements, licences and insurances, and clear enquiry paths for commercial and residential clients. We combine professional design with local SEO so you appear when developers, businesses and homeowners search for builders on the Gold Coast and beyond.',
            renderAnswer: () => (
              <p>
                Yes. Builders and construction firms need a website that shows capability and builds
                trust: project galleries, capability statements, licences and insurances, and clear
                enquiry paths for commercial and residential clients. We combine professional design
                with local SEO so you appear when developers, businesses and homeowners search for
                builders on the Gold Coast and beyond.
              </p>
            ),
          },
          {
            id: 'healthcare-practices',
            question: 'Do you work with healthcare practices?',
            answerText:
              "Yes. Healthcare websites need to be clear, accessible and trustworthy, with online booking, practitioner profiles and service information patients can easily understand. Registered health practitioners must also follow Ahpra's advertising rules, so we plan content with those obligations in mind and recommend your practice reviews it before publishing.",
            renderAnswer: () => (
              <p>
                Yes. Healthcare websites need to be clear, accessible and trustworthy, with online
                booking, practitioner profiles and service information patients can easily
                understand. Registered health practitioners must also follow Ahpra&apos;s
                advertising rules, so we plan content with those obligations in mind and recommend
                your practice reviews it before publishing.
              </p>
            ),
          },
          {
            id: 'restaurants-cafes-tourism',
            question: 'Can you help restaurants, cafes and tourism businesses get more bookings?',
            answerText:
              'Yes. Hospitality and tourism on the Gold Coast are competitive and highly seasonal, so we focus on mobile-friendly menus and booking flows, Google Business Profile optimisation, reviews, local SEO and social media that keeps you front of mind with locals and visitors.',
            renderAnswer: () => (
              <p>
                Yes. Hospitality and tourism on the Gold Coast are competitive and highly seasonal,
                so we focus on mobile-friendly menus and booking flows, Google Business Profile
                optimisation, reviews, local SEO and social media that keeps you front of mind with
                locals and visitors.
              </p>
            ),
          },
          {
            id: 'cleaning-removalist-leads',
            question: 'Can you help cleaning and removalist businesses get more local leads?',
            answerText:
              'Yes. For cleaners and removalists, most enquiries come from people searching on their phone and ready to book. We build fast websites with instant quote forms, suburb-targeted pages, Google Business Profile optimisation and, where useful, AI chatbots that capture leads after hours.',
            renderAnswer: () => (
              <p>
                Yes. For cleaners and removalists, most enquiries come from people searching on
                their phone and ready to book. We build fast websites with instant quote forms,
                suburb-targeted pages, Google Business Profile optimisation and, where useful, AI
                chatbots that capture leads after hours.
              </p>
            ),
          },
          {
            id: 'industry-not-listed',
            question: 'My industry is not listed. Can you still help?',
            answerText:
              'Almost certainly. The fundamentals of a fast, professional website, strong SEO and smart automation apply to nearly every business. Contact us and tell us about your business, and we will explain how we would approach it.',
            renderAnswer: ({ internal }) => (
              <p>
                Almost certainly. The fundamentals of a fast, professional website, strong SEO and
                smart automation apply to nearly every business.{' '}
                {internal('https://chinedigital.com.au/contact/', 'contact', 'Contact us')} and
                tell us about your business, and we will explain how we would approach it.
              </p>
            ),
          },
        ],
      },
      {
        id: 'hosting-maintenance-support',
        number: '09',
        title: 'Hosting, Maintenance & Support FAQs',
        items: [
          {
            id: 'website-hosting',
            question: 'Do you provide website hosting?',
            answerText:
              'Yes. Our website hosting is set up for speed, security and reliability, with essentials such as an SSL certificate and regular backups. Because we built your site, we can also tune the hosting for it and resolve issues without passing you between providers.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. Our{' '}
                {internal(
                  'https://chinedigital.com.au/website-hosting/',
                  'website-hosting',
                  'website hosting'
                )}{' '}
                is set up for speed, security and reliability, with essentials such as an SSL
                certificate and regular backups. Because we built your site, we can also tune the
                hosting for it and resolve issues without passing you between providers.
              </p>
            ),
          },
          {
            id: 'register-manage-domain',
            question: 'Can you register and manage my domain name?',
            answerText:
              'Yes. Our domain management service handles registration, renewals, DNS and email records so your website and email keep running. A .com.au domain requires an Australian presence, such as an ABN, under the rules set by auDA (see how to register a .au domain). We always recommend registering your domain in your own business name.',
            renderAnswer: ({ external, internal }) => (
              <p>
                Yes. Our{' '}
                {internal(
                  'https://chinedigital.com.au/domain-management/',
                  'domain-management',
                  'domain management'
                )}{' '}
                service handles registration, renewals, DNS and email records so your website and
                email keep running. A .com.au domain requires an Australian presence, such as an
                ABN, under the rules set by auDA (
                {external(
                  'https://auda.org.au/au-domain-names/domain-name-help/how-register-au-domain-name-fact-sheet',
                  'see how to register a .au domain'
                )}
                ). We always recommend registering your domain in your own business name.
              </p>
            ),
          },
          {
            id: 'what-maintenance-includes',
            question: 'What does website maintenance include?',
            answerText:
              'Ongoing website maintenance keeps your site secure, fast and up to date. It typically covers software and plugin updates, security monitoring, backups, uptime checks, small content changes and performance tune-ups. Regular maintenance prevents most of the problems that lead to hacked or broken websites.',
            renderAnswer: ({ internal }) => (
              <p>
                Ongoing{' '}
                {internal(
                  'https://chinedigital.com.au/website-maintenance/',
                  'website-maintenance',
                  'website maintenance'
                )}{' '}
                keeps your site secure, fast and up to date. It typically covers software and plugin
                updates, security monitoring, backups, uptime checks, small content changes and
                performance tune-ups. Regular maintenance prevents most of the problems that lead to
                hacked or broken websites.
              </p>
            ),
          },
          {
            id: 'support-after-launch',
            question: 'Do you offer support after my website launches?',
            answerText:
              'Yes. Launch is the start of the relationship, not the end. We provide training at handover and offer ongoing support, maintenance and marketing plans, so you always have a team to call when you need changes, have questions or want to grow further.',
            renderAnswer: () => (
              <p>
                Yes. Launch is the start of the relationship, not the end. We provide training at
                handover and offer ongoing support, maintenance and marketing plans, so you always
                have a team to call when you need changes, have questions or want to grow further.
              </p>
            ),
          },
          {
            id: 'who-owns-website-domain',
            question: 'Who owns my website and domain?',
            answerText:
              "Your domain should always be registered in your business's name, and we set it up that way. Ownership of your website's design, content and code is set out clearly in your proposal before any work begins, so there are no surprises later.",
            renderAnswer: () => (
              <p>
                Your domain should always be registered in your business&apos;s name, and we set it
                up that way. Ownership of your website&apos;s design, content and code is set out
                clearly in your proposal before any work begins, so there are no surprises later.
              </p>
            ),
          },
          {
            id: 'broken-hacked-slow-website',
            question: 'My website is broken, hacked or very slow. Can you help?',
            answerText:
              'Yes. Contact us with your website address and a description of the problem. We will diagnose the cause, restore or repair the site, and recommend changes such as security hardening, speed optimisation or a maintenance plan to stop it happening again.',
            renderAnswer: ({ internal }) => (
              <p>
                Yes. Contact us with your website address and a description of the problem. We will
                diagnose the cause, restore or repair the site, and recommend changes such as
                security hardening,{' '}
                {internal(
                  'https://chinedigital.com.au/website-speed-optimisation/',
                  'website-speed-optimisation',
                  'speed optimisation'
                )}{' '}
                or a maintenance plan to stop it happening again.
              </p>
            ),
          },
        ],
      },
      {
        id: 'pricing-process-getting-started',
        number: '10',
        title: 'Pricing, Process & Getting Started FAQs',
        items: [
          {
            id: 'process-new-project',
            question: 'What is your process for a new website or digital project?',
            answerText:
              'Every project follows five clear stages, so you always know what happens next: Consultation and strategy: we learn about your business, customers, competitors and goals. Planning and design: we map the pages, features and user journey, then design the look and feel for your approval. Development and implementation: we build the website, store, software or automation, with SEO built in. Testing and quality assurance: we test on different devices and browsers, check speed, forms and payments, and fix any issues. Launch and continuous optimisation: we go live, monitor performance and keep improving results.',
            renderAnswer: () => (
              <div className="space-y-3">
                <p>
                  Every project follows five clear stages, so you always know what happens next:
                </p>
                <ol className="space-y-2 pl-5 list-decimal marker:text-[#00D4FF] marker:font-mono">
                  <li>
                    <strong className="text-white">Consultation and strategy:</strong> we learn
                    about your business, customers, competitors and goals.
                  </li>
                  <li>
                    <strong className="text-white">Planning and design:</strong> we map the pages,
                    features and user journey, then design the look and feel for your approval.
                  </li>
                  <li>
                    <strong className="text-white">Development and implementation:</strong> we build
                    the website, store, software or automation, with SEO built in.
                  </li>
                  <li>
                    <strong className="text-white">Testing and quality assurance:</strong> we test
                    on different devices and browsers, check speed, forms and payments, and fix any
                    issues.
                  </li>
                  <li>
                    <strong className="text-white">Launch and continuous optimisation:</strong> we
                    go live, monitor performance and keep improving results.
                  </li>
                </ol>
              </div>
            ),
          },
          {
            id: 'free-quotes',
            question: 'Do you offer free quotes?',
            answerText:
              'Yes. Tell us what you need through our get a quote form or call 0485 921 955. We will ask a few questions about your goals, then send a clear, itemised quote so you can compare options with confidence.',
            renderAnswer: ({ quote }) => (
              <p>
                Yes. Tell us what you need through our {quote(QUOTE_URL, 'get a quote')} form or
                call{' '}
                <a href="tel:0485921955" className={inlineLinkClass}>
                  0485 921 955
                </a>
                . We will ask a few questions about your goals, then send a clear, itemised quote so
                you can compare options with confidence.
              </p>
            ),
          },
          {
            id: 'small-business-budget',
            question: 'Can you work with a small business or start-up budget?',
            answerText:
              'Yes. Small and medium-sized businesses are our focus. We scope solutions to suit your budget and can break larger projects into phases, starting with what will bring in customers first, such as a professional website and Google Business Profile, then adding SEO, marketing or automation as you grow.',
            renderAnswer: () => (
              <p>
                Yes. Small and medium-sized businesses are our focus. We scope solutions to suit your
                budget and can break larger projects into phases, starting with what will bring in
                customers first, such as a professional website and Google Business Profile, then
                adding SEO, marketing or automation as you grow.
              </p>
            ),
          },
          {
            id: 'what-to-prepare',
            question: 'What do I need to prepare before we start?',
            answerText:
              'It helps to have your logo and brand colours, a list of your services or products, any photos you want to use, examples of websites you like, and logins for your current domain, hosting or social accounts. If you do not have everything yet, that is fine. We will guide you through what is needed and can help with copywriting and design.',
            renderAnswer: () => (
              <p>
                It helps to have your logo and brand colours, a list of your services or products,
                any photos you want to use, examples of websites you like, and logins for your
                current domain, hosting or social accounts. If you do not have everything yet, that
                is fine. We will guide you through what is needed and can help with copywriting and
                design.
              </p>
            ),
          },
          {
            id: 'how-to-choose-agency',
            question: 'How do I choose the right digital agency on the Gold Coast?',
            answerText:
              'Look at real examples of their work, ask how they measure results, and check they explain their approach clearly without guaranteeing rankings. Make sure you will own your domain and understand what is included in ongoing fees. A good agency should also understand both your local market and how customers now search, including AI tools. We are happy to answer all of these questions on a no-obligation call.',
            renderAnswer: () => (
              <p>
                Look at real examples of their work, ask how they measure results, and check they
                explain their approach clearly without guaranteeing rankings. Make sure you will own
                your domain and understand what is included in ongoing fees. A good agency should
                also understand both your local market and how customers now search, including AI
                tools. We are happy to answer all of these questions on a no-obligation call.
              </p>
            ),
          },
        ],
      },
    ],
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    if (!normalizedQuery) return faqCategories;
    return faqCategories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.answerText.toLowerCase().includes(normalizedQuery) ||
            cat.title.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [faqCategories, normalizedQuery]);

  const totalQuestionsCount = useMemo(
    () => faqCategories.reduce((acc, cat) => acc + cat.items.length, 0),
    [faqCategories]
  );

  const structuredData = useMemo(() => {
    const allItems = faqCategories.flatMap((cat) => cat.items);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://chinedigital.com.au/faqs/#webpage',
          url: 'https://chinedigital.com.au/faqs/',
          name: 'Gold Coast Digital Agency FAQs: Web, SEO & AI | Chine Digital',
          description:
            'Gold Coast digital agency FAQs answered: website costs, timelines, SEO, AI Overviews, eCommerce and automation. Chine Digital, est. 2017. Request a quote.',
          isPartOf: {
            '@id': 'https://chinedigital.com/#website',
          },
          about: {
            '@type': 'Thing',
            name: 'Gold Coast digital agency FAQs',
          },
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
              name: 'FAQs',
              item: 'https://chinedigital.com.au/faqs/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: allItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answerText,
            },
          })),
        },
      ],
    };
  }, [faqCategories]);

  const scrollToCategory = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full relative overflow-x-clip bg-[#070B14] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ========================================================================
          HERO SECTION
          ======================================================================== */}
      <section
        aria-labelledby="faqs-hero-title"
        className="sb-photo-band relative overflow-hidden py-14 sm:py-20 border-b border-white/10"
        style={{
          background:
            'radial-gradient(circle at 82% 22%, rgba(22, 119, 255, 0.22) 0%, transparent 44%), radial-gradient(circle at 18% 82%, rgba(0, 212, 255, 0.14) 0%, transparent 40%), linear-gradient(135deg, #05070D 0%, #070F22 55%, #0A1530 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 chine-tech-grid opacity-25"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] bg-[#0D162C]/85 border border-[#38BDF8]/25 text-[#A8B3C7]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1 hover:text-[#38BDF8] transition-colors cursor-pointer font-medium"
            >
              <Home className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3 h-3 shrink-0 opacity-55" aria-hidden="true" />
            <span className="text-[#38BDF8] font-semibold" aria-current="page">
              FAQs
            </span>
          </nav>

          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#00D4FF]">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Gold Coast Digital Agency FAQs · Est. 2017</span>
            </div>

            <h1
              id="faqs-hero-title"
              className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold font-['Outfit'] tracking-tight leading-[1.08] text-white"
            >
              Gold Coast Digital Agency FAQs – Websites, SEO &amp; AI, Answered
            </h1>

            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-3xl">
              Honest, plain-English answers from Chine Digital, a Carrara-based web design, SEO and
              AI agency helping Gold Coast and Australian businesses grow online since 2017.
            </p>

            {/* Requested Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={QUOTE_URL}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenEstimator();
                }}
                className="chine-btn-primary px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="tel:0485921955"
                className="px-6 py-3.5 rounded-xl border border-[#238BFF]/45 bg-[#081329]/90 hover:border-[#18D5FF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#18D5FF]" />
                <span>Call 0485 921 955</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          INTRO SECTION & DOCUMENTATION INDEX
          ======================================================================== */}
      <section className="py-12 sm:py-16 border-b border-white/10 bg-[#0A101E]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-4xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white leading-tight">
              Your Questions About Web Design, SEO, AI Search and Automation on the Gold Coast
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Chine Digital is a Gold Coast digital agency based in Carrara, Queensland, established
              in 2017. We design and build custom websites and online stores, and deliver SEO, AI
              search optimisation, digital marketing, AI automation, custom software and mobile apps
              for small and medium-sized businesses on the Gold Coast and across Australia. Below
              are straight answers to the questions business owners ask us most – about cost,
              timeframes, ownership, rankings and AI. Can&apos;t find your question? Call{' '}
              <a href="tel:0485921955" className={inlineLinkClass}>
                0485 921 955
              </a>{' '}
              or {linkHelpers.quote(QUOTE_URL, 'request a free quote')}.
            </p>
          </div>

          {/* Documentation Search & Quick Category Jump */}
          <div className="chine-3d-monolith rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-xl">
                <Search className="w-4 h-4 text-[#00D4FF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search all ${totalQuestionsCount} FAQs (e.g. cost, Shopify, SEO, AI Overviews, .com.au)...`}
                  aria-label="Search Gold Coast digital agency FAQs"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#070B14] border border-white/15 text-sm text-white placeholder-[#8E9EB5] focus:outline-none focus:border-[#00D4FF]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E9EB5] hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono text-[#00D4FF]">
                  {faqCategories.length} Categories · {totalQuestionsCount} Questions
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIds(
                        new Set(faqCategories.flatMap((c) => c.items.map((i) => i.id)))
                      )
                    }
                    className="px-3 py-1.5 rounded-lg bg-[#070B14] border border-white/15 hover:border-[#00D4FF]/60 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
                  >
                    Expand All
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenIds(new Set())}
                    className="px-3 py-1.5 rounded-lg bg-[#070B14] border border-white/15 hover:border-[#00D4FF]/60 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
                  >
                    Collapse All
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {faqCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    if (cat.items[0]) {
                      setOpenIds((prev) => new Set(prev).add(cat.items[0].id));
                    }
                    window.setTimeout(() => scrollToCategory(cat.id), 40);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#070B14] border border-white/10 hover:border-[#00D4FF]/60 text-xs text-[#CBD5E1] hover:text-white transition-colors cursor-pointer text-left"
                >
                  <span className="font-mono text-[#00D4FF] mr-1.5">{cat.number}.</span>
                  <span>{cat.title.replace(/ FAQs$/, '')}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          FAQ ACCORDION DOCUMENTATION SECTIONS
          ======================================================================== */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {visibleCategories.length === 0 ? (
            <div className="chine-3d-monolith rounded-2xl p-8 text-center space-y-4">
              <p className="text-base text-[#CBD5E1]">
                No FAQ entries matched &quot;{searchQuery}&quot;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="chine-btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Show All FAQs
              </button>
            </div>
          ) : (
            visibleCategories.map((category) => (
              <div
                key={category.id}
                id={category.id}
                className="scroll-mt-24 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#1677FF]/20 border border-[#00D4FF]/35 text-xs font-mono font-bold text-[#00D4FF]">
                      {category.number}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white">
                      {category.title}
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-[#8E9EB5] shrink-0">
                    {category.items.length} Questions
                  </span>
                </div>

                <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0D1424]/85 overflow-hidden">
                  {category.items.map((item) => {
                    const isOpen = Boolean(normalizedQuery) || openIds.has(item.id);
                    const panelId = `faq-panel-${item.id}`;
                    return (
                      <article
                        key={item.id}
                        id={item.id}
                        className={`transition-colors ${
                          isOpen ? 'bg-[#101A30]/75' : 'hover:bg-white/[0.02]'
                        }`}
                      >
                        <h3 className="m-0">
                          <button
                            type="button"
                            onClick={() => toggleFaqItem(item.id)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00D4FF]"
                          >
                            <span
                              className={`text-base sm:text-lg font-bold font-['Outfit'] leading-snug transition-colors ${
                                isOpen
                                  ? 'text-[#00D4FF]'
                                  : 'text-white group-hover:text-[#00D4FF]'
                              }`}
                            >
                              {item.question}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-all duration-200 ${
                                isOpen
                                  ? 'bg-[#1677FF]/25 border-[#00D4FF]/60 text-[#00D4FF]'
                                  : 'bg-[#070B14] border-white/15 text-[#AAB5C8] group-hover:border-[#00D4FF]/45 group-hover:text-white'
                              }`}
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </span>
                          </button>
                        </h3>

                        <div
                          id={panelId}
                          className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                            isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="px-5 sm:px-7 pb-6 pt-0 text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed border-t border-white/[0.06]">
                              <div className="pt-4">{item.renderAnswer(linkHelpers)}</div>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <div className="chine-hairline-glow" aria-hidden="true" />

      {/* ========================================================================
          CLOSING CTA SECTION
          ======================================================================== */}
      <section className="py-16 sm:py-20 bg-[#070B14]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="chine-3d-monolith rounded-3xl p-7 sm:p-10 lg:p-12 space-y-8">
            <div className="max-w-3xl space-y-4">
              <h2 className="text-2xl sm:text-4xl font-extrabold font-['Outfit'] text-white leading-tight">
                Still Have Questions? Talk to a Gold Coast Digital Agency That Gives Straight Answers
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Whether you need a new website, more enquiries from Google, visibility in AI search
                or a smarter way to run your business, Chine Digital can help. Tell us what you are
                trying to achieve and we will recommend a practical next step, with a clear quote
                and no jargon.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <a
                href="tel:0485921955"
                className="rounded-2xl bg-[#070B14]/90 border border-white/10 hover:border-[#00D4FF]/50 p-4 flex items-center gap-3 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/35 flex items-center justify-center text-[#00D4FF] shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <span className="font-semibold text-white">Call 0485 921 955</span>
              </a>

              <a
                href="mailto:admin@chinedigital.com.au"
                className="rounded-2xl bg-[#070B14]/90 border border-white/10 hover:border-[#00D4FF]/50 p-4 flex items-center gap-3 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/35 flex items-center justify-center text-[#00D4FF] shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="font-semibold text-white break-all">
                  Email admin@chinedigital.com.au
                </span>
              </a>

              <div className="rounded-2xl bg-[#070B14]/90 border border-white/10 p-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/35 flex items-center justify-center text-[#00D4FF] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="font-medium text-[#CBD5E1]">
                  Visit us at 1 Mitchell Ct, Carrara QLD 4211
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={QUOTE_URL}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenEstimator();
                }}
                className="chine-btn-primary px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://chinedigital.com.au/contact/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-xl border border-white/15 hover:border-[#00D4FF] text-sm font-semibold text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Contact Us</span>
              </a>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center gap-2.5 text-sm text-[#CBD5E1]">
              <BookOpen className="w-4 h-4 text-[#00D4FF] shrink-0" />
              <p>
                Want to learn more first? Read practical guides on websites, SEO and AI on our{' '}
                {linkHelpers.blog('https://chinedigital.com.au/blog/', 'blog')}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
