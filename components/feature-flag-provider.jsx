'use client';

import { VWOProvider } from 'vwo-fme-react-sdk';

export function FeatureFlagProvider({ children }) {
    return (
        <VWOProvider
            userContext={{
                id: 'USER_676'
            }}
            config={{
                accountId: '1132869',
                sdkKey: 'd6e63cc45819fcfbf0e0165824a846f7'
            }}
        >
            {children}
        </VWOProvider>
    );
}
