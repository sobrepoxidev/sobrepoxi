import type { Metadata } from 'next';
import { ServiceLandingPage, generateServiceLandingMetadata } from '@/features/content/presentation/pages/landing/ServiceLandingPage';

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return generateServiceLandingMetadata('residential', params);
}

export default async function Page({ params }: { params: Params }) {
  return <ServiceLandingPage landingKey="residential" params={params} />;
}
