import ErrorBoundary from '../components/ErrorBoundary';
import { lazy, Suspense } from 'react';
import DragonLoading from './DragonLoading';

function Fallback() {
  return <img className="dragon-fallback" src={`${import.meta.env.BASE_URL}images/dragon-head.webp`} alt="" aria-hidden="true" />;
}

const Trail = lazy(() => import('./DragonTrail').catch(() => ({ default: Fallback })));

/** Content renders independently while the unchanged 3D renderer loads. */
export default function LazyDragonTrail({ variant = 'default', quietHeading = false }: { variant?: 'default' | 'about'; quietHeading?: boolean }) {
  return <ErrorBoundary fallback={<Fallback />}><Suspense fallback={<DragonLoading />}><Trail variant={variant} quietHeading={quietHeading} /></Suspense></ErrorBoundary>;
}
