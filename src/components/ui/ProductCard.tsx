"use client";

import React, { useState, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Star,
  ShoppingBag,
  Check,
  Eye,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowLeftRight,
  Share2,
} from "lucide-react";
import { Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { usePreferencesStore } from "@/store/usePreferencesStore";
import { useCompareStore } from "@/store/useCompareStore";

interface ProductCardProps {
  product: Product;
  index?: number;
  className?: string;
}

export default function ProductCard({ product, index = 0, className = "" }: ProductCardProps) {
  const [isAddedRecently, setIsAddedRecently] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [showShareNotice, setShowShareNotice] = useState(false);
  const [compareToast, setCompareToast] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product.colors?.[0]?.name
  );

  const cardRef = useRef<HTMLDivElement>(null);

  // Store bindings - all preserved with zero logic changes
  const addItemToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id));
  const openQuickView = usePreferencesStore((s) => s.openQuickView);
  const currency = usePreferencesStore((s) => s.currency);

  const addToCompare = useCompareStore((s) => s.addToCompare);
  const removeFromCompare = useCompareStore((s) => s.removeFromCompare);
  const inCompare = useCompareStore((s) => s.isInCompare(product.id));

  // Multi-angle images
  const productImages = useMemo(() => {
    if (product.images && product.images.length > 0) {
      if (product.images.length === 1) {
        return [
          product.images[0],
          product.images[0] + "&auto=format&fit=crop&w=1000&q=85",
          product.images[0] + "&crop=faces,top&w=1000&q=85",
        ];
      }
      return product.images;
    }
    return ["/placeholder.png"];
  }, [product.images]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (productImages.length > 1 && activeImgIdx === 0) {
      setActiveImgIdx(1);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setActiveImgIdx(0);
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev + 1) % productImages.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItemToCart(
      product,
      1,
      selectedColor || product.colors?.[0]?.name,
      product.sizes?.[0]
    );
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1800);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(product.id);
      setCompareToast("Removed from comparison");
    } else {
      const res = addToCompare(product);
      setCompareToast(res.message);
    }
    setTimeout(() => setCompareToast(null), 2200);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const productUrl = typeof window !== "undefined"
      ? `${window.location.origin}/product/${product.slug}`
      : `/product/${product.slug}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: `Explore ${product.title} on VELORA`,
          url: productUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(productUrl);
      setShowShareNotice(true);
      setTimeout(() => setShowShareNotice(false), 2000);
    }
  };

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  // Clean brand / origin label without ugly truncation
  const brandLabel = (product.brand || "VELORA ATELIER").trim();
  const subcategoryLabel = (product.subcategory || product.category || "").trim();

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group/card relative flex flex-col h-full select-none ${className}`}
    >
      {/* Luxury Boutique Card Container (Inspired by La Scent Uganda & Haute Fashion Houses) */}
      <div className="relative flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-[#11141c] border border-neutral-200/70 dark:border-neutral-800/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_14px_30px_-6px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_14px_30px_-6px_rgba(0,0,0,0.35)] transition-all duration-300">
        
        {/* Micro-Notification Toasts (Share / Compare) */}
        <AnimatePresence>
          {showShareNotice && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              className="absolute top-8 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-[11px] font-medium py-1.5 px-3.5 rounded-full shadow-xl flex items-center gap-1.5 pointer-events-none whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600 stroke-[2.5]" />
              <span>Link copied to clipboard</span>
            </motion.div>
          )}

          {compareToast && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              className="absolute top-8 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-[11px] font-medium py-1.5 px-3.5 rounded-full shadow-xl flex items-center gap-1.5 pointer-events-none whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 dark:text-amber-500 fill-amber-400" />
              <span>{compareToast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
          {/* =================================================================
              1. PRODUCT VISUAL FRAME (Studio Alabaster Backdrop)
              ================================================================= */}
          <div className="relative w-full aspect-[4/5] bg-[#F7F7F8] dark:bg-[#151821] overflow-hidden">
            {/* Smooth Natural Zoom on Hover */}
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={productImages[activeImgIdx] || productImages[0]}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={`object-cover transition-transform duration-700 ease-out ${
                  isHovered ? "scale-105" : "scale-100"
                }`}
                priority={index < 4}
              />
            </div>

            {/* Top-Left Minimalist Luxury Tag */}
            <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
              {product.badge ? (
                <span className="bg-neutral-900/85 dark:bg-white/90 text-white dark:text-neutral-950 text-[9px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full backdrop-blur-md shadow-xs">
                  {product.badge}
                </span>
              ) : discountPercent > 20 ? (
                <span className="bg-white/90 dark:bg-neutral-900/90 text-neutral-900 dark:text-neutral-100 text-[9px] font-semibold tracking-[0.14em] uppercase px-2 py-0.5 rounded-full backdrop-blur-md border border-neutral-200/60 dark:border-neutral-700/60 shadow-xs">
                  {discountPercent}% OFF
                </span>
              ) : null}
            </div>

            {/* Top-Right Discreet Wishlist Button (Clean, Non-Bulky) */}
            <button
              onClick={handleWishlist}
              className={`absolute top-3 right-3 z-30 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-200 cursor-pointer ${
                isInWishlist
                  ? "bg-white text-rose-600 shadow-sm"
                  : "bg-white/80 dark:bg-neutral-900/80 text-neutral-500 dark:text-neutral-400 hover:text-rose-600 hover:bg-white"
              }`}
              aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
              title={isInWishlist ? "Saved in Wishlist" : "Save to Wishlist"}
            >
              <Heart
                className={`w-4 h-4 transition-transform duration-200 ${
                  isInWishlist ? "fill-rose-500 text-rose-500 scale-110" : "stroke-[1.8]"
                }`}
              />
            </button>

            {/* Image Navigation Chevrons (Delicate on Hover) */}
            {productImages.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  aria-label="Previous photo"
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-white/90 dark:bg-neutral-900/90 text-neutral-700 dark:text-neutral-200 backdrop-blur-md flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all hover:scale-110 active:scale-95 shadow-xs cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleNextImage}
                  aria-label="Next photo"
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-white/90 dark:bg-neutral-900/90 text-neutral-700 dark:text-neutral-200 backdrop-blur-md flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all hover:scale-110 active:scale-95 shadow-xs cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            {/* Multi-angle indicator line at bottom of image */}
            {productImages.length > 1 && (
              <div className="absolute bottom-1.5 left-4 right-4 z-20 flex items-center gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                {productImages.map((_, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setActiveImgIdx(idx);
                    }}
                    className={`h-0.5 flex-1 rounded-full transition-all duration-200 cursor-pointer ${
                      activeImgIdx === idx ? "bg-neutral-900 dark:bg-white" : "bg-neutral-300/60 dark:bg-neutral-600/60"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Sleek Floating Action Dock (Quick View, Compare, Share) */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 p-1 rounded-full bg-neutral-950/90 dark:bg-white/90 text-white dark:text-neutral-950 backdrop-blur-md shadow-lg opacity-0 group-hover/card:opacity-100 translate-y-2 group-hover/card:translate-y-0 transition-all duration-200">
              <button
                onClick={handleQuickView}
                className="px-3 py-1 rounded-full text-[10.5px] font-medium hover:bg-white/20 dark:hover:bg-neutral-950/10 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                title="Quick View"
              >
                <Eye className="w-3 h-3" />
                <span>Quick View</span>
              </button>

              <div className="w-px h-3 bg-white/20 dark:bg-neutral-950/20" />

              <button
                onClick={handleToggleCompare}
                className={`p-1 rounded-full transition-colors cursor-pointer ${
                  inCompare ? "text-amber-400" : "hover:text-amber-300"
                }`}
                title={inCompare ? "In Comparison" : "Compare"}
                aria-label="Compare"
              >
                <ArrowLeftRight className="w-3 h-3" />
              </button>

              <div className="w-px h-3 bg-white/20 dark:bg-neutral-950/20" />

              <button
                onClick={handleShare}
                className="p-1 rounded-full hover:text-neutral-300 transition-colors cursor-pointer"
                title="Share"
                aria-label="Share"
              >
                <Share2 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* =================================================================
              2. PRODUCT DETAILS SECTION (Minimalist Luxury Typography)
              ================================================================= */}
          <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between bg-white dark:bg-[#11141c]">
            <div>
              {/* Optional Color Swatches */}
              {product.colors && product.colors.length > 1 && (
                <div className="flex items-center gap-1.5 mb-2">
                  {product.colors.slice(0, 5).map((c) => (
                    <button
                      key={c.name}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSelectedColor(c.name);
                      }}
                      title={c.name}
                      style={{ backgroundColor: c.hex }}
                      className={`w-2.5 h-2.5 rounded-full border transition-transform cursor-pointer ${
                        selectedColor === c.name
                          ? "ring-1.5 ring-neutral-900 dark:ring-white scale-125 border-white"
                          : "border-black/15 hover:scale-110"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Brand & Subcategory Eyebrow */}
              <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500 mb-1 line-clamp-1">
                <span>{brandLabel}</span>
                {subcategoryLabel && (
                  <>
                    <span className="mx-1 opacity-50">•</span>
                    <span>{subcategoryLabel}</span>
                  </>
                )}
              </div>

              {/* Clean Product Title */}
              <h3 className="text-[13.5px] sm:text-[14px] font-normal text-neutral-900 dark:text-neutral-100 line-clamp-1 leading-snug group-hover/card:text-[#681a72] dark:group-hover/card:text-[#d8b4fe] transition-colors mb-2">
                {product.title}
              </h3>

              {/* Price Area: Clean & Uncluttered */}
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-base sm:text-[17px] font-semibold text-neutral-950 dark:text-white tracking-tight">
                  {formatPrice(product.price, currency)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xs text-neutral-400 dark:text-neutral-500 line-through font-normal">
                    {formatPrice(product.originalPrice, currency)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium">
                    ({discountPercent}% off)
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Row: Minimal Star Rating & Sleek "Add to Bag" Button */}
            <div className="pt-2.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-2">
              {/* Rating */}
              <div className="flex items-center gap-1 text-[11px] text-neutral-600 dark:text-neutral-400">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400 shrink-0" />
                <span className="font-medium text-neutral-800 dark:text-neutral-200">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-neutral-400 text-[10px]">
                  ({product.reviewsCount > 999 ? `${(product.reviewsCount / 1000).toFixed(1)}k` : product.reviewsCount})
                </span>
              </div>

              {/* Luxury Add to Bag Button */}
              <button
                onClick={handleAddToCart}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-1.5 cursor-pointer shrink-0 ${
                  isAddedRecently
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "bg-neutral-950 hover:bg-[#681a72] text-white dark:bg-white dark:text-neutral-950 dark:hover:bg-amber-100"
                }`}
                title="Add to Bag"
                aria-label={`Add ${product.title} to bag`}
              >
                {isAddedRecently ? (
                  <>
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span className="text-[11px]">Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span className="text-[11px]">Add</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
