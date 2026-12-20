import {
  BentoCatalogStats,
  ComparisonMatrix,
  FullBleedCta,
  GeopoliticsLeaderboard,
  HeroOrbit,
  HowToStartTimeline,
  ManifestoHalftone,
  ReviewsMarquee,
  ScaleChartSection,
  SystemsShowcase,
  WorldsAndPartners,
} from '@/components/home';

export function HomePage() {
  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--ink)]">
      {/* Band 1: Full-Viewport Orbital Hero */}
      <HeroOrbit />

      {/* Band 2: Dot-Matrix Halftone Voxel Manifesto */}
      <ManifestoHalftone />

      {/* Band 3: 2-Column Scale Bar-Chart Split */}
      <ScaleChartSection />

      {/* Band 4: Bento Mosaic Perimeter + KPI Counters */}
      <BentoCatalogStats />

      {/* Band 5: Elevated Comparison Matrix (Laconio vs Typical Servers) */}
      <ComparisonMatrix />

      {/* Band 6: 4-Step Horizontal Process Timeline */}
      <HowToStartTimeline />

      {/* Band 7: Staggered Overlapping 4-Card Feature Showcase */}
      <SystemsShowcase />

      {/* Band 8: Geopolitical Realms + Top-5 Union Podium */}
      <GeopoliticsLeaderboard />

      {/* Band 9: Pastel-Wash Realm Cards + Authentic Partner Strip */}
      <WorldsAndPartners />

      {/* Band 10: 3-Column Vertical Auto-Scrolling Reviews Marquee */}
      <ReviewsMarquee />

      {/* Band 11: Full-Bleed Molten Orange CTA Strip */}
      <FullBleedCta />
    </div>
  );
}
export default HomePage;
