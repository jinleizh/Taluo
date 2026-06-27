import { useEffect, useRef } from 'react';

const AD_CLIENT = 'ca-pub-7158219561942777';

function AdUnit({ adSlot, adFormat = 'auto', style = {} }) {
  const adRef = useRef(null);

  useEffect(() => {
    if (adRef.current && adRef.current.childElementCount === 0) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error('AdSense error:', e);
      }
    }
  }, []);

  return (
    <div style={{ textAlign: 'center', margin: '1.5rem 0', ...style }}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
      />
    </div>
  );
}

export default AdUnit;
