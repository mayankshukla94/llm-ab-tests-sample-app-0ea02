'use client';

import { useGetFlag, useGetFlagVariable, useTrackEvent } from 'vwo-fme-react-sdk';

export default function MyButtonExperiment() {
    const flag = useGetFlag('buyNow');
    const { trackEvent, isReady } = useTrackEvent();

    const variationName = useGetFlagVariable(flag.flag, 'buy_now', '');

    console.log(`Rendering Variation ${variationName}`);

    const isFeatureFlagEnabled = flag.flag.isEnabled();

    function handleClick(){
        if(isReady){
            console.log('Button clicked')
            trackEvent('buyButtonClick')
        }
    }

    return (
        <div className="p-4 bg-gray-800 text-white rounded-lg">
            <h2 className="text-lg font-bold mb-4">Button Experiment</h2>

            {isFeatureFlagEnabled ? (
                <button onClick={()=> handleClick()} className="px-4 py-2 rounded bg-green-500 hover:bg-green-600">
                    {variationName || 'Default Buy Now'}
                </button>
            ) : (
                <p>🚫 Feature flag is OFF</p>
            )}
        </div>
    );
}
