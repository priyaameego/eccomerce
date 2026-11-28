"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Star, Tag, ChevronRight, Gem, Award } from "lucide-react";
import { CATEGORIES } from "@/data/products";

interface MegaMenuProps {
  isOpen: boolean;
  activeCategory: string;
  onClose: () => void;
}

// Detailed category menu structures tailored for Velora Haute Luxury taxonomy
const MEGA_CATEGORY_DATA: Record<
  string,
  {
    col1Title: string;
    col1Links: { label: string; subcategory: string }[];
    col2Title: string;
    col2Links: { label: string; subcategory: string }[];
    tagline: string;
    hubBadge: string;
    curationTitle: string;
  }
> = {
  "Women Ethnic": {
    col1Title: "Ethnic Wear & Sarees",
    col1Links: [
      { label: "All Sarees", subcategory: "Sarees" },
      { label: "Silk Sarees (Banarasi / Kanjivaram)", subcategory: "Silk Sarees" },
      { label: "Cotton & Chanderi Sarees", subcategory: "Cotton Sarees" },
      { label: "Kurtis & Anarkalis", subcategory: "Kurtis" },
      { label: "Kurta Sets with Dupatta", subcategory: "Kurta Sets" },
      { label: "Bridal & Party Lehengas", subcategory: "Lehengas" },
    ],
    col2Title: "Artisanal Weaves & Cuts",
    col2Links: [
      { label: "Banarasi Jacquard Sarees", subcategory: "Silk Sarees" },
      { label: "Jaipur Floral Handblock Sarees", subcategory: "Cotton Sarees" },
      { label: "Georgette Chikankari Kurtis", subcategory: "Kurtis" },
      { label: "Pure Mulmul Kurta Sets", subcategory: "Kurta Sets" },
      { label: "Heavy Velvet Heritage Lehengas", subcategory: "Lehengas" },
      { label: "Embroidered Cocktail Lehengas", subcategory: "Lehengas" },
    ],
    tagline: "Direct from Varanasi, Jaipur & Surat Heritage Weavers",
    hubBadge: "Artisanal Weaves",
    curationTitle: "The Heritage Saree Edit",
  },
  "Women Western": {
    col1Title: "Contemporary Wardrobe",
    col1Links: [
      { label: "Tailored Tops & Blouses", subcategory: "Tops" },
      { label: "Flared & Pleated Maxi Dresses", subcategory: "Dresses" },
      { label: "High-Waist Sculpt Jeans", subcategory: "Jeans" },
      { label: "Relaxed Drop-Shoulder Tops", subcategory: "Tops" },
      { label: "Ribbed Knit & Bodycon Dresses", subcategory: "Dresses" },
      { label: "Botanical Silk Dresses", subcategory: "Dresses" },
    ],
    col2Title: "Curated Silhouettes",
    col2Links: [
      { label: "Chiffon Georgette Blouses", subcategory: "Tops" },
      { label: "Crisp Poplin Casual Shirts", subcategory: "Tops" },
      { label: "Tiered A-Line Midi Dresses", subcategory: "Dresses" },
      { label: "Straight Fit Denim Trousers", subcategory: "Jeans" },
      { label: "Evening Cocktail Western Silhouettes", subcategory: "Dresses" },
      { label: "Minimalist Everyday Dresses", subcategory: "Dresses" },
    ],
    tagline: "Clean Lines, High Streets & Parisian Aesthetics",
    hubBadge: "Parisian Chic",
    curationTitle: "Modern Atelier Capsule",
  },
  "Men": {
    col1Title: "Men's Tailoring & Essentials",
    col1Links: [
      { label: "Tailored Spread Collar Shirts", subcategory: "Shirts" },
      { label: "240 GSM Heavyweight Tees", subcategory: "T-shirts" },
      { label: "Minimalist Graphic Tees", subcategory: "T-shirts" },
      { label: "Slim Fit Stretch Chinos", subcategory: "Trousers" },
      { label: "Pleated Wool-Blend Trousers", subcategory: "Trousers" },
      { label: "Chikankari Festive Kurtas", subcategory: "Ethnic Wear" },
    ],
    col2Title: "Signature Textures",
    col2Links: [
      { label: "Pure Supima Cotton Shirts", subcategory: "Shirts" },
      { label: "Bio-Washed Combed Cotton Tees", subcategory: "T-shirts" },
      { label: "Artisanal Streetwear Silhouettes", subcategory: "T-shirts" },
      { label: "Cotton Lycra Flexible Chinos", subcategory: "Trousers" },
      { label: "Executive Work Trousers", subcategory: "Trousers" },
      { label: "Festive Silk Kurta & Pajama Sets", subcategory: "Ethnic Wear" },
    ],
    tagline: "Tirupur Knit Mills & Ahmedabad Handloom Cotton",
    hubBadge: "Sartorial Quality",
    curationTitle: "The Gentleman's Wardrobe",
  },
  "Kids": {
    col1Title: "Children's Couture & Essentials",
    col1Links: [
      { label: "Festive Party Frocks", subcategory: "Girls Wear" },
      { label: "Combed Cotton Tees & Shorts", subcategory: "Boys Wear" },
      { label: "Organic Cotton Baby Rompers", subcategory: "Baby Wear" },
      { label: "Montessori Sensory Toys", subcategory: "Toys" },
      { label: "Ergonomic School Satchels", subcategory: "School Supplies" },
      { label: "Festive Dhoti & Kurta Sets", subcategory: "Boys Wear" },
    ],
    col2Title: "Gentle Comfort Edits",
    col2Links: [
      { label: "Tulle Princess Birthday Dresses", subcategory: "Girls Wear" },
      { label: "Breathable Playtime Sets", subcategory: "Boys Wear" },
      { label: "Pure Muslin Sleepsuits", subcategory: "Baby Wear" },
      { label: "Safe Wooden & Audio Toys", subcategory: "Toys" },
      { label: "Pastel Toddler Ensembles", subcategory: "Girls Wear" },
      { label: "Hypoallergenic Essentials", subcategory: "Baby Wear" },
    ],
    tagline: "Gentle Natural Fibers for Sensitive Young Skin",
    hubBadge: "Pure & Organic",
    curationTitle: "Little Connoisseur",
  },
  "Home & Kitchen": {
    col1Title: "Living & Sanctum",
    col1Links: [
      { label: "300 TC Pure Cotton Bedsheets", subcategory: "Bedsheets" },
      { label: "Tri-Ply Stainless Steel Cookware", subcategory: "Cookware" },
      { label: "Blackout Thermal Window Drapes", subcategory: "Curtains" },
      { label: "Modular Spice & Storage Organizers", subcategory: "Kitchen Storage" },
      { label: "Hand-Poured Soy Wax Candles", subcategory: "Home Decor" },
      { label: "Luxury Cotton Towels & Bath Mats", subcategory: "Bedsheets" },
    ],
    col2Title: "Interior Accents",
    col2Links: [
      { label: "Jaipur Sanganeri Bedsheets", subcategory: "Bedsheets" },
      { label: "Hard-Anodized Induction Cookware", subcategory: "Cookware" },
      { label: "Jacquard Room Darkening Drapes", subcategory: "Curtains" },
      { label: "BPA-Free Pantry Jars & Racks", subcategory: "Kitchen Storage" },
      { label: "Nordic Minimalist Vases", subcategory: "Home Decor" },
      { label: "Egyptian Cotton Bath Sheets", subcategory: "Bedsheets" },
    ],
    tagline: "Panipat Weavers & Moradabad Brass Craftsmen",
    hubBadge: "Artisan Living",
    curationTitle: "The Modern Sanctuary",
  },
  "Beauty & Health": {
    col1Title: "Niche Scents & Skincare",
    col1Links: [
      { label: "Artisanal Eau de Parfum & Ouds", subcategory: "Fragrances" },
      { label: "Hydrating Hyaluronic Serums", subcategory: "Skincare" },
      { label: "Velvet Matte Moisture Lipsticks", subcategory: "Makeup" },
      { label: "Cold-Pressed Hair Ritual Oils", subcategory: "Haircare" },
      { label: "Botanical Body Elixirs", subcategory: "Personal Care" },
      { label: "Exotic Amber & Rose Perfumes", subcategory: "Fragrances" },
    ],
    col2Title: "Rituals & Formulas",
    col2Links: [
      { label: "Long-Lasting Luxury Attars & Perfumes", subcategory: "Fragrances" },
      { label: "Vitamin C Radiance Serums", subcategory: "Skincare" },
      { label: "Waterproof Smudge-Proof Kajal", subcategory: "Makeup" },
      { label: "Ayurvedic Herbal Hair Oils", subcategory: "Haircare" },
      { label: "Moisturizing Shea Body Washes", subcategory: "Personal Care" },
      { label: "Pure Floral Waters & Mists", subcategory: "Skincare" },
    ],
    tagline: "Inspired by High-End Grasse & Middle Eastern Haute Parfumerie",
    hubBadge: "Haute Parfumerie",
    curationTitle: "The Signature Scent Edit",
  },
  "Jewellery & Accessories": {
    col1Title: "Fine Adornments & Heirlooms",
    col1Links: [
      { label: "Heritage Kundan & Polki Sets", subcategory: "Necklaces" },
      { label: "Handcrafted Temple Jhumkas", subcategory: "Earrings" },
      { label: "24K Micro-Plated Gold Bangles", subcategory: "Bangles & Bracelets" },
      { label: "UV400 Polarized Designer Sunglasses", subcategory: "Sunglasses" },
      { label: "Full-Grain Italian Leather Belts", subcategory: "Accessories" },
      { label: "Zircon Solitaire Cocktail Rings", subcategory: "Necklaces" },
    ],
    col2Title: "Jeweller's Craft",
    col2Links: [
      { label: "Bridal Choker & Matha Patti Sets", subcategory: "Necklaces" },
      { label: "Gold Plated Meenakari Chandbalis", subcategory: "Earrings" },
      { label: "Adjustable Kada Bangles", subcategory: "Bangles & Bracelets" },
      { label: "Aviator & Wayfarer Classic Shades", subcategory: "Sunglasses" },
      { label: "Artisanal Reversible Leather Belts", subcategory: "Accessories" },
      { label: "Kundan Pearl Statement Chokers", subcategory: "Necklaces" },
    ],
    tagline: "Jaipur Gemstone Cutters & Rajkot Goldsmith Guilds",
    hubBadge: "Royal Heritage",
    curationTitle: "Imperial Adornments",
  },
  "Bags & Footwear": {
    col1Title: "Leathercraft & Footwear",
    col1Links: [
      { label: "Structured Vegan Leather Totes", subcategory: "Handbags" },
      { label: "Cushioned Ortho-Sole Daily Flats", subcategory: "Flats & Sandals" },
      { label: "Breathable Lightweight Trainers", subcategory: "Sneakers" },
      { label: "Full-Grain Leather Oxford Shoes", subcategory: "Formal Shoes" },
      { label: "Convertible Crossbody Pouches", subcategory: "Handbags" },
      { label: "Handcrafted Kolhapuri Mules", subcategory: "Flats & Sandals" },
    ],
    col2Title: "Couture Silhouettes",
    col2Links: [
      { label: "Quilted Evening Clutch Bags", subcategory: "Handbags" },
      { label: "Embroidered Velvet Mojaris", subcategory: "Flats & Sandals" },
      { label: "Memory Foam Running Sneakers", subcategory: "Sneakers" },
      { label: "Derby & Brogue Dress Shoes", subcategory: "Formal Shoes" },
      { label: "Jacquard Travel Duffel Bags", subcategory: "Handbags" },
      { label: "Block Heel Ankle Straps", subcategory: "Flats & Sandals" },
    ],
    tagline: "Agra Master Cobblers & Kolhapur Guild Artisans",
    hubBadge: "Master Cobblers",
    curationTitle: "The Artisanal Footwear Edit",
  },
  "Electronics": {
    col1Title: "Acoustics & Precision Devices",
    col1Links: [
      { label: "Spatial Audio ANC Earbuds", subcategory: "Audio & Headphones" },
      { label: "Sapphire Glass Smartwatches", subcategory: "Smartwatches" },
      { label: "65W GaN Fast Wall Chargers", subcategory: "Mobile Accessories" },
      { label: "Immersive 360° Bluetooth Speakers", subcategory: "Speakers" },
      { label: "Minimalist Touch LED Desk Lamps", subcategory: "Gadgets" },
      { label: "Hi-Res Studio Monitor Headphones", subcategory: "Audio & Headphones" },
    ],
    col2Title: "Precision Engineering",
    col2Links: [
      { label: "AMOLED Display Health Monitors", subcategory: "Smartwatches" },
      { label: "Dual Port Braided Type-C Hubs", subcategory: "Mobile Accessories" },
      { label: "Waterproof Outdoor Soundbars", subcategory: "Speakers" },
      { label: "Eye-Care Ambient Workspace Lamps", subcategory: "Gadgets" },
      { label: "40Hr Battery Audiophile Pods", subcategory: "Audio & Headphones" },
      { label: "Ultra-Slim GaN Power Adapters", subcategory: "Mobile Accessories" },
    ],
    tagline: "Certified Pure Acoustics & Certified Circuit Architecture",
    hubBadge: "Acoustic Engineering",
    curationTitle: "The Precision Audio Edit",
  },
};

export default function MegaMenu({ isOpen, activeCategory, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  const currentCategory =
    CATEGORIES.find((c) => c.name === activeCategory) || CATEGORIES[0];
  const menuData = MEGA_CATEGORY_DATA[currentCategory.name] || {
    col1Title: `All ${currentCategory.name}`,
    col1Links: currentCategory.subcategories.slice(0, 6).map((s) => ({ label: s, subcategory: s })),
    col2Title: "Popular Silhouettes",
    col2Links: currentCategory.subcategories.slice(3, 9).map((s) => ({ label: s, subcategory: s })),
    tagline: "Direct Mill Provenance & Handcrafted Luxury",
    hubBadge: "Maison Selection",
    curationTitle: `The ${currentCategory.name} Edit`,
  };

  return (
    <div
      onMouseEnter={() => {}}
      onMouseLeave={onClose}
      className="absolute top-full left-0 right-0 bg-white/98 dark:bg-[#0c0f17]/98 backdrop-blur-2xl border-t border-b border-neutral-200/80 dark:border-neutral-800 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.12)] z-50 animate-in fade-in slide-in-from-top-1 duration-200"
    >
      {/* Subtle Luxury Gold/Plum Top Hairline Accent */}
      <div className="h-[1.5px] bg-gradient-to-r from-transparent via-[#681a72]/30 dark:via-amber-400/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-7">
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Main 3 Column Links Layout */}
          <div className="col-span-8 grid grid-cols-3 gap-8 border-r border-neutral-100 dark:border-neutral-800/80 pr-8">
            {/* Column 1: Primary Silhouettes / Collections */}
            <div>
              <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-900 dark:text-neutral-100 mb-3.5 pb-2 border-b border-neutral-200/60 dark:border-neutral-800 flex items-center justify-between">
                <span>{menuData.col1Title}</span>
              </h4>
              <ul className="space-y-2">
                {menuData.col1Links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={`/shop?category=${encodeURIComponent(currentCategory.name)}&subcategory=${encodeURIComponent(item.subcategory)}`}
                      onClick={onClose}
                      className="text-[13px] text-neutral-600 dark:text-neutral-300 hover:text-[#681a72] dark:hover:text-[#d8b4fe] hover:translate-x-1 transition-all inline-flex items-center gap-1.5 py-0.5 group/link"
                    >
                      <ChevronRight className="w-3 h-3 text-neutral-300 dark:text-neutral-600 group-hover/link:text-[#681a72] dark:group-hover/link:text-[#d8b4fe] transition-colors" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Fabrics, Weaves & Signatures */}
            <div>
              <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-900 dark:text-neutral-100 mb-3.5 pb-2 border-b border-neutral-200/60 dark:border-neutral-800 flex items-center justify-between">
                <span>{menuData.col2Title}</span>
              </h4>
              <ul className="space-y-2">
                {menuData.col2Links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={`/shop?category=${encodeURIComponent(currentCategory.name)}&subcategory=${encodeURIComponent(item.subcategory)}`}
                      onClick={onClose}
                      className="text-[13px] text-neutral-600 dark:text-neutral-300 hover:text-[#681a72] dark:hover:text-[#d8b4fe] hover:translate-x-1 transition-all inline-flex items-center gap-1.5 py-0.5 group/link"
                    >
                      <ChevronRight className="w-3 h-3 text-neutral-300 dark:text-neutral-600 group-hover/link:text-[#681a72] dark:group-hover/link:text-[#d8b4fe] transition-colors" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Curated Edits & Signatures (Luxury terminology preserving exact filter routes) */}
            <div>
              <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-900 dark:text-neutral-100 mb-3.5 pb-2 border-b border-neutral-200/60 dark:border-neutral-800">
                Curated Edits
              </h4>
              <ul className="space-y-2.5 text-[13px]">
                <li>
                  <Link
                    href={`/shop?category=${encodeURIComponent(currentCategory.name)}&deal=true`}
                    onClick={onClose}
                    className="flex items-center gap-2 py-0.5 text-neutral-900 dark:text-neutral-100 font-medium hover:text-[#681a72] dark:hover:text-[#d8b4fe] hover:translate-x-1 transition-all group/deal"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                    <span>Runway & Special Edits</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/shop?category=${encodeURIComponent(currentCategory.name)}&filter=under299`}
                    onClick={onClose}
                    className="text-neutral-600 dark:text-neutral-300 hover:text-[#681a72] dark:hover:text-[#d8b4fe] hover:translate-x-1 transition-all flex items-center gap-2 py-0.5"
                  >
                    <Tag className="w-3 h-3 text-neutral-400" />
                    <span>Essential Wardrobe Edit</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/shop?category=${encodeURIComponent(currentCategory.name)}&filter=under499`}
                    onClick={onClose}
                    className="text-neutral-600 dark:text-neutral-300 hover:text-[#681a72] dark:hover:text-[#d8b4fe] hover:translate-x-1 transition-all flex items-center gap-2 py-0.5"
                  >
                    <Gem className="w-3 h-3 text-neutral-400" />
                    <span>Signature Capsule Selection</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/shop?category=${encodeURIComponent(currentCategory.name)}&sort=rating`}
                    onClick={onClose}
                    className="text-neutral-700 dark:text-neutral-200 hover:text-[#681a72] dark:hover:text-[#d8b4fe] hover:translate-x-1 transition-all flex items-center gap-2 py-0.5 font-medium"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                    <span>Connoisseur Picks (4.8★)</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/shop?category=${encodeURIComponent(currentCategory.name)}`}
                    onClick={onClose}
                    className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:translate-x-1 transition-all flex items-center gap-2 py-0.5 text-xs"
                  >
                    <Award className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                    <span>Certified Mill Provenance</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Haute Editorial Showcase Card */}
          <div className="col-span-4 pl-2">
            <div className="relative rounded-2xl overflow-hidden bg-neutral-50/90 dark:bg-[#121622] p-4 border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9.5px] font-semibold tracking-[0.2em] uppercase bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 px-2.5 py-0.5 rounded-full">
                    {menuData.hubBadge}
                  </span>
                  <span className="text-[10px] text-amber-700 dark:text-amber-300 font-medium tracking-wide flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
                    Maison Exclusive
                  </span>
                </div>

                <h5 className="font-serif text-neutral-950 dark:text-white text-base tracking-tight mb-1">
                  {menuData.curationTitle}
                </h5>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-3.5 line-clamp-1 font-light">
                  {menuData.tagline}
                </p>

                <div className="relative h-32 w-full rounded-xl overflow-hidden mb-3.5 shadow-xs border border-neutral-200/60 dark:border-neutral-700/60 bg-neutral-100 dark:bg-neutral-800">
                  <Image
                    src={currentCategory.image}
                    alt={currentCategory.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="360px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              <Link
                href={`/shop?category=${encodeURIComponent(currentCategory.name)}`}
                onClick={onClose}
                className="w-full py-2.5 bg-neutral-950 hover:bg-[#681a72] dark:bg-white dark:hover:bg-amber-100 text-white dark:text-neutral-950 text-[11px] font-medium tracking-[0.16em] uppercase rounded-xl flex items-center justify-center gap-2 transition-colors shadow-xs active:scale-[0.98]"
              >
                <span>Explore {currentCategory.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
