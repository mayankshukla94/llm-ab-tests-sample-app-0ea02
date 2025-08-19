'use client';

import { useEffect, useState, useContext } from 'react';
import { useDecision, OptimizelyContext } from '@optimizely/react-sdk';

export default function MyButtonExperiment() {
  const [mounted, setMounted] = useState(false);
  const [decision] = useDecision('my_experiment');
  const { optimizely } = useContext(OptimizelyContext);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const label = decision?.variables?.string_variable ?? 'Buy Now';

  const handleClick = () => {
    try {
      optimizely?.track('buy_button_click');
    } catch (e) {
      console.error('Tracking failed:', e);
    }
  };

  return (
    <button
      type="button"
      onClick={() => {
        console.log("Clicked!");
        handleClick();
      }}
      style={{
        cursor: "pointer",
        padding: "12px 24px",
        backgroundColor: "orange",
        color: "white",
        zIndex: 9999,
        position: "relative",
      }}
    >
      {label}
    </button>
  );
  
}
