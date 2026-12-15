import { LegalPage, generateLegalMetadata, generateLegalStaticParams } from '../legal-page';

export const generateStaticParams = generateLegalStaticParams;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return generateLegalMetadata('about', locale);
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <LegalPage kind="about" locale={locale} />;
}
