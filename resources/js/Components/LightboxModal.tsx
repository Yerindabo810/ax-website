import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { useRoutes } from '@/lib/utils';

interface LightboxState {
  src: string;
  title: string;
}

export function openAxLightbox(src: string, title: string) {
  window.dispatchEvent(new CustomEvent('ax:open-lightbox', { detail: { src, title } }));
}

export function LightboxModal() {
  const { assetUrl } = useRoutes();
  const [image, setImage] = React.useState<LightboxState | null>(null);

  React.useEffect(() => {
    const handleCustom = (e: Event) => {
      const detail = (e as CustomEvent<LightboxState>).detail;
      if (detail?.src) {
        setImage({ src: assetUrl(detail.src), title: detail.title || 'System Preview' });
      }
    };

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setImage(null);
      }
    };

    window.addEventListener('ax:open-lightbox', handleCustom);
    document.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('ax:open-lightbox', handleCustom);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [assetUrl]);

  React.useEffect(() => {
    document.body.style.overflow = image ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [image]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setImage(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 text-slate-950">
              <div className="flex items-center gap-2 text-sm font-bold font-display">
                <Maximize2 className="h-4 w-4 text-blue-700" />
                <span>{image.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setImage(null)}
                aria-label="Close Preview"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-slate-900 transition-colors hover:bg-blue-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[82vh] justify-center overflow-auto bg-ax-mist p-2 sm:p-4">
              <img
                src={image.src}
                alt={image.title}
                className="max-h-[75vh] w-auto rounded-lg object-contain shadow-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
