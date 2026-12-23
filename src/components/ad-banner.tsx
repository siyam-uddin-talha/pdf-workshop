'use client';

import { useEffect, useState } from 'react';

const desktop = { key: '044423272cc7ebcf90d0241916be1339', width: 160, height: 600 };
const mobile = { key: 'f4432a789f9729b02c4eea030dad17f8', width: 320, height: 50 };

export function AdBanner({ placement }: { placement: 'left' | 'right' | 'mobile' }) {
  const isMobile = placement === 'mobile';
  const unit = isMobile ? mobile : desktop;
  const [visible, setVisible] = useState(false);

  // CSS alone would still load the hidden placements.
  useEffect(() => {
    const media = window.matchMedia(isMobile ? '(320px <= width < 80rem)' : '(width >= 80rem)');
    const update = () => setVisible(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [isMobile]);

  if (!visible) return null;

  // Render into the sandbox directly. A second iframe stays blank here.
  const options = { ...unit, format: 'js', async: true, params: {} };
  return (
    <iframe
      title={`Advertisement (${placement})`}
      className="block mx-auto border-0"
      width={unit.width}
      height={unit.height}
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      srcDoc={`<!doctype html><body style="margin:0;overflow:hidden">
        <div id="atContainer-${unit.key}"></div>
        <script>window.atOptions = ${JSON.stringify(options)};</script>
        <script data-cfasync="false" src="https://bauval.org/22/${unit.key}"></script>
      </body>`}
    />
  );
}
