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
      product.colors?.[0]?.name,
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
          text: `Check out ${product.title} on VELORA`,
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

  // Reviews formatting matching Meesho screenshot (e.g. 59787 Reviews)
  const formattedReviews = useMemo(() => {
    const count = product.reviewsCount || 1200;
    return count.toLocaleString();
  }, [product.reviewsCount]);

  // Is Mall brand check (shows Mall blue badge like Meesho)
  const isMall = product.badge?.toLowerCase().includes("mall") || product.isDeal || product.rating >= 4.0;

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group/card relative flex flex-col h-full select-none ${className}`}
    >
      {/* Exact Meesho Desktop Card Container */}
      <div className="relative flex flex-col h-full rounded-xl overflow-hidden bg-white dark:bg-[#151c2c] border border-gray-200/90 dark:border-gray-800 shadow-2xs hover:shadow-md transition-shadow duration-200">
        
        {/* Micro-Notification Toasts (Share / Compare) */}
        <AnimatePresence>
          {showShareNotice && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#16191f] text-white text-[11px] font-semibold py-1 px-3 rounded-full shadow-lg flex items-center gap-1.5 pointer-events-none whitespace-nowrap"
            >
              <Check className="w-3 h-3 text-emerald-400 stroke-[2.5]" />
              <span>Link copied</span>
            </motion.div>
          )}

          {compareToast && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#16191f] text-white text-[11px] font-semibold py-1 px-3 rounded-full shadow-lg flex items-center gap-1.5 pointer-events-none whitespace-nowrap"
            >
              <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span>{compareToast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
          {/* =================================================================
              1. PRODUCT IMAGE AREA (Exact Meesho 1:1 Aspect Ratio + Rounded Top)
              ================================================================= */}
          <div className="relative w-full aspect-square bg-gray-50 dark:bg-[#111726] overflow-hidden">
            <Image
              src={productImages[activeImgIdx] || productImages[0]}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-contain p-2 transition-transform duration-300 group-hover/card:scale-102"
              priority={index < 4}
            />

            {/* Top-Right Discreet Wishlist Button */}
            <button
              onClick={handleWishlist}
              className={`absolute top-2.5 right-2.5 z-20 w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isInWishlist
                  ? "bg-white text-rose-500 shadow-sm"
                  : "bg-white/80 hover:bg-white text-gray-400 hover:text-rose-500 shadow-2xs"
              }`}
              aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
              title={isInWishlist ? "Saved in Wishlist" : "Save to Wishlist"}
            >
              <Heart
                className={`w-3.5 h-3.5 transition-transform ${
                  isInWishlist ? "fill-rose-500 text-rose-500 scale-110" : ""
                }`}
              />
            </button>

            {/* Bottom-Right: "+2 More" Pill (Exact Meesho Multi-Image indicator) */}
            {productImages.length > 1 && (
              <div className="absolute bottom-2 right-2 z-10 text-[10px] font-medium text-gray-600 dark:text-gray-300 bg-white/90 dark:bg-gray-900/90 px-1.5 py-0.5 rounded shadow-2xs">
                +{productImages.length - 1} More
              </div>
            )}

            {/* Bottom-Left: Limited Deal Timer (if deal) */}
            {product.isDeal && (
              <div className="absolute bottom-2 left-2 z-10 text-[9.5px] font-medium text-amber-900 bg-amber-100/95 dark:bg-amber-950/90 dark:text-amber-200 px-1.5 py-0.5 rounded shadow-2xs flex items-center gap-1">
                <span>🔥</span>
                <span>00h : 59m : 00s</span>
              </div>
            )}

            {/* Photo Navigation Chevrons on Hover */}
            {productImages.length > 1 && (
              <>
                <button
                  onClick={handleNextImage}
                  aria-label="Next photo"
                  className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-white/90 text-gray-700 shadow-sm flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity cursor-pointer hover:scale-105"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handlePrevImage}
                  aria-label="Previous photo"
                  className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-white/90 text-gray-700 shadow-sm flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity cursor-pointer hover:scale-105"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            {/* Quick Action Floating Bar on Hover (Quick View, Compare, Share) */}
            <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity duration-200">
              <button
                onClick={handleQuickView}
                className="w-7 h-7 rounded-full bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 hover:text-black hover:bg-white shadow-2xs flex items-center justify-center cursor-pointer"
                title="Quick View"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleToggleCompare}
                className={`w-7 h-7 rounded-full bg-white/90 dark:bg-gray-800/90 shadow-2xs flex items-center justify-center cursor-pointer ${
                  inCompare ? "text-amber-500" : "text-gray-600 dark:text-gray-300 hover:text-black"
                }`}
                title="Compare"
              >
                <ArrowLeftRight className="w-3 h-3" />
              </button>
              <button
                onClick={handleShare}
                className="w-7 h-7 rounded-full bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300 hover:text-black hover:bg-white shadow-2xs flex items-center justify-center cursor-pointer"
                title="Share"
              >
                <Share2 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* =================================================================
              2. CARD DETAILS AREA (Exact Typography & Font Sizes from Meesho)
              ================================================================= */}
          <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between bg-white dark:bg-[#151c2c]">
            <div>
              {/* Product Title (Exact Meesho text-sm, muted gray color, truncated) */}
              <div className="flex items-center justify-between gap-1 mb-1">
                <p className="text-[13px] sm:text-[14px] text-gray-500 dark:text-gray-400 font-normal truncate leading-snug">
                  {product.title}
                </p>
                {isMall && (
                  <span className="shrink-0 text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/70 dark:text-blue-300 px-1.5 py-0.5 rounded leading-none">
                    Mall
                  </span>
                )}
              </div>

              {/* Price Line (Exact Meesho: Bold Selling Price, Strikethrough MRP, Plain Green Discount %) */}
              <div className="flex items-baseline gap-1.5 sm:gap-2 mb-2 flex-wrap">
                <span className="text-base sm:text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                  {formatPrice(product.price, currency)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xs text-gray-400 dark:text-gray-500 line-through font-normal">
                    {formatPrice(product.originalPrice, currency)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs font-semibold text-[#038d63] dark:text-emerald-400">
                    {discountPercent}% off
                  </span>
                )}
              </div>
            </div>

            {/* Bottom Row: Exact Meesho Green Rating Pill + Review Count + Add to Bag button */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5 min-w-0">
                {/* Meesho Solid Rich Green Rating Pill */}
                <span className="inline-flex items-center gap-1 bg-[#23bb75] text-white text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-full shrink-0">
                  <span>{product.rating.toFixed(1)}</span>
                  <Star className="w-2.5 h-2.5 fill-white text-white stroke-[2]" />
                </span>

                {/* Review Count (Exact Meesho Format: e.g. 59787 Reviews) */}
                <span className="text-xs text-gray-500 dark:text-gray-400 font-normal truncate">
                  {formattedReviews} Reviews
                </span>
              </div>

              {/* Add to Cart Button (Accessible on Mobile and Hover on Desktop) */}
              <button
                onClick={handleAddToCart}
                className={`py-1 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1 ${
                  isAddedRecently
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-100 hover:bg-[#681a72] hover:text-white dark:bg-gray-800 dark:hover:bg-[#c084fc] text-gray-700 dark:text-gray-200"
                }`}
                title="Add to Cart"
                aria-label={`Add ${product.title} to cart`}
              >
                {isAddedRecently ? (
                  <>
                    <Check className="w-3 h-3 stroke-[2.5]" />
                    <span className="text-[11px]">Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3 h-3" />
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
