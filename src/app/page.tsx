import Navigation from '@/components/Navigation';
import UniverseView from '@/components/views/UniverseView';
import MarketMapView from '@/components/views/MarketMapView';
import TrackerView from '@/components/views/TrackerView';
import ComparisonView from '@/components/views/ComparisonView';
import MapperView from '@/components/views/MapperView';
import DomainVectorView from '@/components/views/DomainVectorView';
import FundamentalsView from '@/components/views/FundamentalsView';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const params = await searchParams;
  const view = params?.view || 'universe';

  return (
    <>
      <Navigation />
      {view === 'universe' && <UniverseView />}
      {view === 'market-map' && <MarketMapView />}
      {view === 'tracker' && <TrackerView />}
      {view === 'compare' && <ComparisonView />}
      {view === 'mapper' && <MapperView />}
      {view === 'domain' && <DomainVectorView />}
      {view === 'fundamentals' && <FundamentalsView />}
    </>
  );
}
