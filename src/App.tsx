/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { KineticScrollHeader } from './components/KineticScrollHeader';
import { EditorialViewfinder } from './components/EditorialViewfinder';
import { FrontierVault } from './components/FrontierVault';
import { InstitutionalSlate } from './components/InstitutionalSlate';
import { SystemManifesto } from './components/SystemManifesto';
import { SeoSchema } from './components/SeoSchema';

export default function App() {
  return (
    <main className="min-h-screen bg-obsidian text-bone selection:bg-gold/20 selection:text-gold">
      <SeoSchema />
      
      {/* Background grain texture for that "museum-grade art book" feel */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.015] z-50 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      <KineticScrollHeader />
      <EditorialViewfinder />
      <InstitutionalSlate />
      <FrontierVault />
      <SystemManifesto />
    </main>
  );
}

