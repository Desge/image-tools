import type { Metadata } from 'next';
import { AppLink } from '@/components/AppLink';
import { localeCodes } from '@/i18n';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://image.toolconv.com';

type LegalPageKind = 'about' | 'privacy' | 'terms' | 'contact';

const LEGAL_CONTENT: Record<LegalPageKind, {
  title: string;
  description: string;
  sections: Array<{ heading: string; body: string[] }>;
}> = {
  about: {
    title: 'About ImageTools',
    description: 'Learn about ImageTools, a privacy-first collection of browser-based image utilities from toolconv.',
    sections: [
      {
        heading: 'What ImageTools provides',
        body: [
          'ImageTools is part of the toolconv family. It provides browser-based utilities for compressing, resizing, cropping, converting, watermarking, editing, and preparing images for the web.',
          'The tools are designed for creators, developers, students, marketers, and anyone who needs quick image edits without installing desktop software.',
        ],
      },
      {
        heading: 'Privacy-first processing',
        body: [
          'Wherever technically possible, image processing runs locally in your browser. Your selected images are handled by browser APIs such as Canvas and are not intentionally uploaded to toolconv servers for processing.',
          'Advertising and analytics, where present, are separate from file processing and do not inspect your image contents.',
        ],
      },
      {
        heading: 'Related toolconv sites',
        body: [
          'toolconv also maintains PDF tools at pdf.toolconv.com and unit conversion tools at unit.toolconv.com. These projects share the same goal: useful, fast, privacy-aware tools that remain easy to access.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'Privacy policy for ImageTools, including local image processing, advertising, analytics, cookies, and contact information.',
    sections: [
      {
        heading: 'Local image processing',
        body: [
          'ImageTools is designed so common image tasks can run inside your browser. Images you select for supported tools are processed locally on your device and are not intentionally uploaded to toolconv servers.',
          'Some browser features may temporarily store data in memory while a tool is running. Clearing the page, closing the tab, or clearing browser data removes that local session state.',
        ],
      },
      {
        heading: 'Information we may receive',
        body: [
          'Like most websites, hosting infrastructure may receive basic technical information such as IP address, browser user agent, referring URL, request time, and error logs.',
          'If you email us, we receive the message content and contact information you choose to provide.',
        ],
      },
      {
        heading: 'Advertising and cookies',
        body: [
          'ImageTools may use Google AdSense to display advertisements. Google and its partners may use cookies, web beacons, IP addresses, device identifiers, and similar technologies to serve, measure, and personalize ads.',
          'You can review Google privacy practices at policies.google.com/privacy and manage Google ad personalization at adssettings.google.com.',
        ],
      },
      {
        heading: 'Analytics',
        body: [
          'ImageTools may use Plausible Analytics or platform analytics to understand aggregate usage, site performance, errors, and content quality. Analytics are not used to inspect your images.',
        ],
      },
      {
        heading: 'Contact',
        body: [
          'For privacy questions or data requests, contact support@toolconv.com.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    description: 'Terms of use for ImageTools browser-based image utilities.',
    sections: [
      {
        heading: 'Use of the tools',
        body: [
          'ImageTools is provided for personal, educational, and business image workflows. You are responsible for the images you choose to process and for reviewing the output before publishing or sharing it.',
        ],
      },
      {
        heading: 'Acceptable use',
        body: [
          'Do not use ImageTools to process illegal, harmful, abusive, or infringing content. Do not attempt to disrupt, overload, reverse engineer, or misuse the website or its infrastructure.',
        ],
      },
      {
        heading: 'No warranty',
        body: [
          'ImageTools is provided as is and as available. We work to keep the tools reliable, but we do not guarantee perfect results for every image, browser, format, or device.',
        ],
      },
      {
        heading: 'Third-party services',
        body: [
          'ImageTools may display advertisements or link to third-party websites. Those third parties are responsible for their own content, services, and privacy practices.',
        ],
      },
    ],
  },
  contact: {
    title: 'Contact ImageTools',
    description: 'Contact ImageTools for support, corrections, privacy questions, and partnership requests.',
    sections: [
      {
        heading: 'Email',
        body: [
          'For support, corrections, privacy questions, sponsorships, and partnerships, contact support@toolconv.com.',
          'Please include the page URL, your browser, your device type, and a short description of the issue. Do not send confidential images unless we explicitly request them.',
        ],
      },
      {
        heading: 'Helpful details',
        body: [
          'If a tool result looks wrong, include the input format, expected output format, selected settings, and whether the issue happens in another browser.',
        ],
      },
    ],
  },
};

export function generateLegalStaticParams() {
  return localeCodes().map((locale) => ({ locale }));
}

export function generateLegalMetadata(kind: LegalPageKind, locale: string): Metadata {
  const content = LEGAL_CONTENT[kind];
  return {
    title: `${content.title} | ImageTools`,
    description: content.description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/${kind}/`,
      languages: {
        'x-default': `${SITE_URL}/en/${kind}/`,
        ...Object.fromEntries(localeCodes().map((l) => [l, `${SITE_URL}/${l}/${kind}/`])),
      },
    },
  };
}

export function LegalPage({ kind, locale }: { kind: LegalPageKind; locale: string }) {
  const content = LEGAL_CONTENT[kind];

  return (
    <article className="mx-auto max-w-3xl py-10">
      <div className="mb-8">
        <AppLink href={`/${locale}/`} className="text-sm font-medium hover:underline" style={{ color: 'var(--text-link)' }}>
          Back to ImageTools
        </AppLink>
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
        {content.title}
      </h1>
      <p className="text-base sm:text-lg leading-8 mb-10" style={{ color: 'var(--text-secondary)' }}>
        {content.description}
      </p>
      <div className="space-y-10">
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              {section.heading}
            </h2>
            <div className="space-y-4">
              {section.body.map((paragraph) => (
                <p key={paragraph} className="leading-8" style={{ color: 'var(--text-secondary)' }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
