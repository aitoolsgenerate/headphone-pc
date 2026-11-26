import { useEffect, useState } from 'react';
import { X, Minus, Plus, Check } from 'lucide-react';
import type { HeadphoneProduct } from '../data/headphones';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: HeadphoneProduct | null;
  initialFinish: string;
  onClose: () => void;
  onAddToBag: (product: HeadphoneProduct, finishName: string, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  initialFinish,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedFinish, setSelectedFinish] = useState(initialFinish);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedFinish(initialFinish || product.finishes[0]?.name || '');
      setQuantity(1);
    }
  }, [product, initialFinish]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const specRows = [
    { label: 'Driver Architecture', value: product.specs.driver },
    { label: 'Noise Cancellation', value: product.specs.ancDepth },
    { label: 'Battery Endurance', value: product.specs.battery },
    { label: 'Wireless Latency', value: product.specs.latency },
    { label: 'Connectivity', value: product.specs.connectivity },
    { label: 'Supported Codecs', value: product.specs.codecs },
    { label: 'Fast Charging', value: product.specs.charging },
    { label: 'Weight', value: product.specs.weight },
  ];

  const handleAdd = () => {
    onAddToBag(product, selectedFinish, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-zinc-200 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-zinc-700 border border-zinc-200 hover:bg-zinc-100 hover:text-zinc-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 bg-[#EFEFF1] flex flex-col justify-between p-6 sm:p-8">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E7E7EA]">
              <ResilientImage
                src={product.image}
                alt={`${product.name} in ${selectedFinish}`}
                fallbackTitle={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-300/70 flex items-center justify-between text-xs text-zinc-600">
              <span>2-Year Acoustic Hardware Warranty</span>
              <span aria-hidden="true">·</span>
              <span>30-Day Studio Trial</span>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 pr-10">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.availability}</span>
                <span aria-hidden="true">·</span>
                <span>Ships in 24h</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950"
              >
                {product.name}
              </h2>

              <p className="mt-2 font-mono-spec text-xl font-bold text-zinc-950 tabular-nums">
                ${product.price.toFixed(2)}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                {product.description}
              </p>

              <div className="mt-6">
                <span className="block text-xs font-semibold text-zinc-700">
                  Finish: <span className="font-normal text-zinc-500">{selectedFinish}</span>
                </span>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {product.finishes.map((finish) => {
                    const active = finish.name === selectedFinish;
                    return (
                      <button
                        key={finish.name}
                        type="button"
                        onClick={() => setSelectedFinish(finish.name)}
                        className={`inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 ${
                          active
                            ? 'border-zinc-950 bg-zinc-950 text-white'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: finish.hex }}
                          aria-hidden="true"
                        />
                        <span>{finish.name}</span>
                        {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-zinc-200 pt-4">
                <h3 className="text-xs font-semibold text-zinc-900">Technical Specifications</h3>
                <dl className="mt-3 divide-y divide-zinc-100 text-xs">
                  {specRows.map((row) => (
                    <div key={row.label} className="py-2 flex items-baseline justify-between gap-4">
                      <dt className="text-zinc-500 shrink-0">{row.label}</dt>
                      <dd className="text-right font-medium text-zinc-900 tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-200 flex items-center gap-3">
              <div className="inline-flex items-center border border-zinc-300 rounded-lg h-11 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="h-full px-3 text-zinc-600 hover:text-zinc-950 transition-colors focus-visible:outline-2 focus-visible:outline-zinc-950"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-8 text-center font-mono-spec text-sm font-semibold tabular-nums text-zinc-950">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="h-full px-3 text-zinc-600 hover:text-zinc-950 transition-colors focus-visible:outline-2 focus-visible:outline-zinc-950"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-11 px-6 rounded-lg bg-zinc-950 text-white text-sm font-semibold hover:bg-[#D92B2B] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                Add to Bag · ${(product.price * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
