'use client';

import { OptimizelyProvider, createInstance } from '@optimizely/react-sdk';

const optimizelyClient = createInstance({
  sdkKey: 'rwrwer',
  logLevel: 'info',
});

export default function Providers({ children }) {
  return (
    <OptimizelyProvider optimizely={optimizelyClient} user={{ id: 'user123' }}>
      {children}
    </OptimizelyProvider>
  );
}
