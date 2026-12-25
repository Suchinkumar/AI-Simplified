import ParticleField3D from '@/components/ParticleField3D';
import ClickBurst3D from './ClickBurst3D';
import CursorSpotlight from './CursorSpotlight';

/**
 * Site-wide 3D layer mounted once in the root layout: a depth particle field
 * behind every page, a cursor glow, and 3D spark bursts on click/tap.
 * The layout root is `isolate`, so the -z-10 field sits above the page
 * background but below all content.
 */
export default function SiteFX() {
  return (
    <>
      <ParticleField3D className="fixed inset-0 -z-10 opacity-70" />
      <CursorSpotlight />
      <ClickBurst3D />
    </>
  );
}
