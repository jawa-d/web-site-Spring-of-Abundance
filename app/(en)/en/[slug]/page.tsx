import { interiorMetadata, renderInterior, staticPages, type InteriorRouteProps } from '@/lib/interior-route';

export const dynamicParams = false;
export const generateStaticParams = staticPages;

export function generateMetadata(props: InteriorRouteProps) {
  return interiorMetadata('en', props);
}

export default function Page(props: InteriorRouteProps) {
  return renderInterior('en', props);
}
