import { LegalPage, generateLegalMetadata, generateLegalStaticParams } from '../legal-page';

export const generateStaticParams = generateLegalStaticParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return generateLegalMetadata('contact', locale);
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <LegalPage kind="contact" locale={locale} />;
}
