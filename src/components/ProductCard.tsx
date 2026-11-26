import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import type { HeadphoneProduct } from '../data/headphones';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: HeadphoneProduct;
  onSelect: (product: HeadphoneProduct, finishName: string) => void;
  onAddToBag: (product: HeadphoneProduct, finishName: string) => void;
}

export function ProductCard({ product, onSelect, onAddToBag }: ProductCardProps) {
  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeFinish = product.finishes[selectedFinishIndex] ?? product.finishes[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToBag(product, activeFinish.name);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      className="group flex flex-col bg-white border border-zinc-200/90 rounded-xl overflow-hidden transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-14px_rgba(20,21,24,0.14)]"
    >
      <button
        type="button"
        onClick={() => onSelect(product, activeFinish.name)}
        className="relative block w-full aspect-[4/3] bg-[#EFEFF1] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92B2B]"
        aria-label={`View details for ${product.name}`}
      >
        <ResilientImage
          src={product.image}
          alt={`${product.name} in ${activeFinish.name}`}
          fallbackTitle={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 text-[11px] font-medium tracking-wide text-zinc-600">
          {product.availability}
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
            <span className="truncate">{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap shrink-0 tabular-nums">
              {product.batteryHours}h Battery
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-zinc-950">
            <button
              type="button"
              onClick={() => onSelect(product, activeFinish.name)}
              className="text-left hover:text-[#D92B2B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92B2B]"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-zinc-600 line-clamp-2">
            {product.tagline}
          </p>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2" role="radiogroup" aria-label={`Select finish for ${product.name}`}>
              {product.finishes.map((finish, idx) => {
                const isSelected = idx === selectedFinishIndex;
                return (
                  <button
                    key={finish.name}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={finish.name}
                    title={finish.name}
                    onClick={() => setSelectedFinishIndex(idx)}
                    className={`h-5 w-5 rounded-full border transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${
                      isSelected
                        ? 'border-zinc-950 ring-2 ring-zinc-950/20 scale-105'
                        : 'border-zinc-300 hover:scale-105'
                    }`}
                    style={{ backgroundColor: finish.hex }}
                  />
                );
              })}
            </div>
            <span className="text-xs text-zinc-500 truncate">{activeFinish.name}</span>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
          <span className="font-mono-spec text-[15px] font-bold text-zinc-950 tabular-nums">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 ${
              justAdded
                ? 'bg-emerald-700 text-white'
                : 'bg-zinc-950 text-white hover:bg-[#D92B2B]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
