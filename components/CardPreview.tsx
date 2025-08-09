import React, { forwardRef, useMemo } from 'react';
import Icon from './Icon';

interface CardPreviewProps {
  title: string;
  description: string;
  link: string;
  imageUrl: string | null;
  template: string;
  aspectRatio: string;
}

const ImagePlaceholder: React.FC<{className?: string, text?: string}> = ({className, text}) => (
    <div className={`w-full h-full flex items-center justify-center text-center ${className}`}>
        <span className="text-lg">{text || '[ YOUR IMAGE HERE ]'}</span>
    </div>
);

// Helper to clean up the URL for display
const displayUrl = (url: string) => {
    if (!url) return '';
    return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
};


// --- Template 1: Pixel Cluster ---
const PixelClusterBackground: React.FC = () => {
    const pixels = useMemo(() => {
        const pixelCount = 70;
        return Array.from({ length: pixelCount }, (_, i) => {
            const size = Math.random() < 0.8 ? (Math.random() < 0.7 ? 2 : 4) : 8;
            const blur = Math.random() < 0.4 ? '1px' : '0px';
            const opacity = Math.random() * 0.5 + 0.1;
            const hasGlow = Math.random() < 0.6;
            const glowBlur = hasGlow ? Math.random() * 6 + 4 : 0;
            const glowOpacity = hasGlow ? Math.random() * 0.3 + 0.2 : 0;
            return {
                id: i, top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
                width: `${size}px`, height: `${size}px`, filter: `blur(${blur})`, opacity,
                boxShadow: hasGlow ? `0 0 ${glowBlur}px rgba(255, 255, 255, ${glowOpacity})` : 'none',
            };
        });
    }, []);
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
            {pixels.map(p => <div key={p.id} className="absolute bg-white" style={{...p}} />)}
        </div>
    );
};
const PixelClusterTemplate = forwardRef<HTMLDivElement, Omit<CardPreviewProps, 'template'>>(({ title, description, link, imageUrl, aspectRatio }, ref) => (
    <div ref={ref} className={`bg-black w-full mx-auto rounded-2xl font-pixel relative overflow-hidden text-white flex flex-col aspect-[${aspectRatio}]`}>
      <PixelClusterBackground />
      <div className="relative z-10 flex flex-col h-full">
        <div className="w-full h-3/5 flex items-center justify-center p-4 min-h-0">
            {imageUrl ? <img src={imageUrl} alt="Uploaded content" className="max-w-full max-h-full object-contain rounded-lg" />
            : <ImagePlaceholder className="border-2 border-dashed border-gray-600 rounded-lg bg-black/30 backdrop-blur-sm text-gray-400" />}
        </div>
        <div className="flex-1 p-6 flex flex-col items-center justify-center text-center min-h-0 bg-black/50 backdrop-blur-sm">
            <h2 className="text-3xl sm:text-4xl md:text-5xl break-words">{title || 'TITLE'}</h2>
            <p className="text-lg sm:text-xl text-gray-400 mt-4 break-words">{description || 'Description'}</p>
        </div>
        {link && (
          <div className="bg-black/70 backdrop-blur-sm p-3 flex items-center justify-center gap-2 text-gray-300 border-t border-gray-700">
              <Icon name="link" className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm truncate">{displayUrl(link)}</span>
          </div>
        )}
      </div>
    </div>
));


// --- Template 2: Neo Brutalist ---
const NeoBrutalistTemplate = forwardRef<HTMLDivElement, Omit<CardPreviewProps, 'template'>>(({ title, description, link, imageUrl, aspectRatio }, ref) => (
    <div ref={ref} className={`font-pixel bg-black p-2 border-2 border-black relative w-full mx-auto shadow-[8px_8px_0px_rgba(0,0,0,1)] aspect-[${aspectRatio}]`}>
        <div className="w-full h-full bg-black text-white border-2 border-white flex flex-col">
            <div className="flex items-center gap-2 p-2 border-b-2 border-white">
                <div className="w-3 h-3 rounded-full bg-white"></div>
                <div className="w-3 h-3 rounded-full bg-white"></div>
                <div className="w-3 h-3 rounded-full bg-white"></div>
            </div>
            <div className="flex-grow p-4 flex items-center justify-center min-h-0">
                 {imageUrl ? <img src={imageUrl} alt="Uploaded content" className="max-w-full max-h-full object-contain" />
                 : <ImagePlaceholder className="border-2 border-dashed border-white text-white" />}
            </div>
            <div className="p-4 border-t-2 border-white text-center">
                 <h2 className="text-3xl sm:text-4xl break-words">{title || 'TITLE'}</h2>
                 <p className="text-base sm:text-lg text-gray-300 mt-2 break-words">{description || 'Description'}</p>
            </div>
             {link && (
                <div className="bg-white text-black p-2 flex items-center justify-center gap-2">
                    <Icon name="link" className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm truncate">{displayUrl(link)}</span>
                </div>
             )}
        </div>
    </div>
));


// --- Template 3: Modern Gradient ---
const ModernGradientTemplate = forwardRef<HTMLDivElement, Omit<CardPreviewProps, 'template'>>(({ title, description, link, imageUrl, aspectRatio }, ref) => (
    <div ref={ref} className={`w-full mx-auto rounded-2xl p-1 bg-gradient-to-br from-blue-500 to-purple-600 aspect-[${aspectRatio}]`}>
        <div className="bg-gray-900 text-white w-full h-full rounded-[14px] flex flex-col overflow-hidden">
            <div className="flex-grow flex items-center justify-center p-4 min-h-0">
                {imageUrl ? <img src={imageUrl} alt="Uploaded content" className="max-w-full max-h-full object-contain rounded-lg" />
                : <ImagePlaceholder className="border-2 border-dashed border-gray-600 rounded-lg text-gray-500" />}
            </div>
            <div className="p-6 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold break-words">{title || 'TITLE'}</h2>
                <p className="text-base sm:text-lg text-gray-400 mt-2 break-words">{description || 'Description'}</p>
            </div>
            {link && (
                <div className="bg-black/30 p-3 mt-auto flex items-center justify-center gap-2 text-gray-300">
                    <Icon name="link" className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm truncate">{displayUrl(link)}</span>
                </div>
            )}
        </div>
    </div>
));


// --- Template 4: Minimalist Light ---
const MinimalistLightTemplate = forwardRef<HTMLDivElement, Omit<CardPreviewProps, 'template'>>(({ title, description, link, imageUrl, aspectRatio }, ref) => (
    <div ref={ref} className={`w-full mx-auto rounded-xl bg-white text-black border border-gray-200 shadow-md flex flex-col aspect-[${aspectRatio}]`}>
        <div className="flex-grow p-4 flex items-center justify-center min-h-0">
            {imageUrl ? <img src={imageUrl} alt="Uploaded content" className="max-w-full max-h-full object-contain rounded-lg" />
            : <ImagePlaceholder className="border-2 border-dashed border-gray-300 rounded-lg text-gray-400" />}
        </div>
        <div className="p-6 text-center border-t border-gray-100">
            <h2 className="text-3xl sm:text-4xl font-bold break-words">{title || 'TITLE'}</h2>
            <p className="text-base sm:text-lg text-gray-600 mt-2 break-words">{description || 'Description'}</p>
        </div>
        {link && (
            <div className="bg-gray-50 p-3 mt-auto flex items-center justify-center gap-2 text-gray-500 border-t border-gray-200 rounded-b-xl">
                <Icon name="link" className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm truncate">{displayUrl(link)}</span>
            </div>
        )}
    </div>
));


// --- Main Switcher Component ---
const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(({ template, ...props }, ref) => {
    switch(template) {
        case 'neo-brutalist':
            return <NeoBrutalistTemplate {...props} ref={ref} />;
        case 'modern-gradient':
            return <ModernGradientTemplate {...props} ref={ref} />;
        case 'minimalist-light':
            return <MinimalistLightTemplate {...props} ref={ref} />;
        case 'pixel-cluster':
        default:
            return <PixelClusterTemplate {...props} ref={ref} />;
    }
});

CardPreview.displayName = 'CardPreview';
export default CardPreview;