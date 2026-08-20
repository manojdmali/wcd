import React, { useState } from 'react';

interface OdishaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  alt?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8',
  md: 'w-11 h-11',
  lg: 'w-14 h-14',
  xl: 'w-18 h-18',
};

const PRIMARY_LOGO_URL = 'https://wcd.odisha.gov.in/themes/swfthree/images/logo-odisha.png';
const LOCAL_LOGO_PATH = '/logo-odisha.png';

export const OdishaLogo: React.FC<OdishaLogoProps> = ({
  className = '',
  size = 'md',
  alt = 'Government of Odisha Emblem - WCD',
}) => {
  const [imgSrc, setImgSrc] = useState<string>(PRIMARY_LOGO_URL);
  const [hasFailedAll, setHasFailedAll] = useState(false);

  const handleError = () => {
    if (imgSrc === PRIMARY_LOGO_URL) {
      setImgSrc(LOCAL_LOGO_PATH);
    } else if (imgSrc === LOCAL_LOGO_PATH) {
      // If local also fails, try primary once more or show the vector emblem
      setHasFailedAll(true);
    }
  };

  if (hasFailedAll) {
    return (
      <div
        className={`${sizeClasses[size]} ${className} rounded-full bg-slate-900 border-2 border-amber-500/80 flex items-center justify-center text-white shrink-0 p-1 shadow-sm select-none`}
        title={alt}
      >
        <div className="w-full h-full rounded-full border border-amber-400/60 flex flex-col items-center justify-center text-center p-0.5">
          <span className="text-[7px] leading-none font-bold text-amber-300">ଓଡ଼ିଶା</span>
          <span className="text-[9px] font-black text-white leading-none">ସୁ</span>
          <span className="text-[6px] leading-none text-slate-300">GOVT</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative shrink-0 flex items-center justify-center ${sizeClasses[size]} ${className}`}>
      <img
        src={imgSrc}
        alt={alt}
        onError={handleError}
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
        className="w-full h-full object-contain filter drop-shadow-xs"
        loading="eager"
      />
    </div>
  );
};
