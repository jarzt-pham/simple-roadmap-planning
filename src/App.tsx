/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Timeline } from './components/Timeline';

export default function App() {
  return (
    <div className="h-screen w-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto h-full">
        <Timeline />
      </div>
    </div>
  );
}
