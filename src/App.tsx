/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OperatorHero } from './components/OperatorHero';
import { CapabilitiesMatrix } from './components/CapabilitiesMatrix';
import { CaseStudyGrid } from './components/CaseStudyGrid';
import { OperatorFooter } from './components/OperatorFooter';
import { SeoSchema } from './components/SeoSchema';

export default function App() {
  return (
    <main className="min-h-screen bg-navy text-ivory">
      <SeoSchema />
      <OperatorHero />
      <CapabilitiesMatrix />
      <CaseStudyGrid />
      <OperatorFooter />
    </main>
  );
}
