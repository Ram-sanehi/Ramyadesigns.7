"use client";

import React, { useState, useEffect, useMemo, useRef, useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Clock,
  Sparkles,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { ALL_PRODUCTS } from "@/lib/data";
import { SOCIAL_LINKS } from "@/config/social";
import { isComingSoon } from "@/lib/site-mode";
import { Price } from "@/components/price";
import { getFocusableElements, trapFocusWithinContainer } from "@/lib/focus";
import {
  safeGetStorageArray,
  safeRemoveStorageItem,
  safeSetStorageJSON,
} from "@/lib/localStorage";
import { Product } from "@/types";

const RECENT_SEARCHES_KEY = "ramya_recent_searches";
const MAX_RECENT_SEARCHES = 5;

const POPULAR_SEARCHES = [
  { label: "Bridal Outfits", category: "Bridal" },
  { label: "Party Wear", category: "Party Wear" },
  { label: "Festive Silks", category: "Festive" },
  { label: "Velvet Rose", category: "All" },
  { label: "Everyday Dresses", category: "Everyday" },
] as const;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getSearchTokens(query: string): string[] {
  return Array.from(
    new Set(
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
    )
  ).sort((a, b) => b.length - a.length);
}

function matchesProductQuery(product: Product, query: string): boolean {
  const tokens = getSearchTokens(query);
  if (tokens.length === 0) return false;

  const haystack = [
    product.name,
    product.tagline || "",
    product.collectionName || "",
    product.occasion || "",
    product.fabric || "",
    product.description,
    ...(product.colors?.map((c) => c.name) || []),
    ...(product.tags || []),
  ]
    .join(" ")
    .toLowerCase();

  return tokens.every((token) => haystack.includes(token));
}

function HighlightedText({
  text,
  query,
}: {
  text: string;
  query: string;
}): React.ReactElement {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;

  const escapedFull = escapeRegExp(trimmed);
  const fullRegex = new RegExp(`(${escapedFull})`, "gi");
  const fullParts = text.split(fullRegex);

  if (fullParts.length > 1) {
    return (
      <>
        {fullParts.map((part, idx) =>
          idx % 2 === 1 ? (
            <mark
              key={idx}
              className="bg-tulip-200/90 text-charcoal-900 rounded-xs px-0.5 font-semibold"
            >
              {part}
            </mark>
          ) : (
            <React.Fragment key={idx}>{part}</React.Fragment>
          )
        )}
      </>
    );
  }

  const tokens = getSearchTokens(trimmed);
  if (tokens.length === 0) return <>{text}</>;

  const tokenRegex = new RegExp(`(${tokens.map(escapeRegExp).join("|")})`, "gi");
  const tokenParts = text.split(tokenRegex);

  return (
    <>
      {tokenParts.map((part, idx) =>
        idx % 2 === 1 ? (
          <mark
            key={idx}
            className="bg-tulip-200/90 text-charcoal-900 rounded-xs px-0.5 font-semibold"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

function readRecentSearches(): string[] {
  return safeGetStorageArray<string>(RECENT_SEARCHES_KEY, (item) =>
    typeof item === "string" && item.trim().length > 0 ? item.trim() : null
  ).slice(0, MAX_RECENT_SEARCHES);
}

export interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const onCloseRef = useRef(onClose);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>(ALL_PRODUCTS);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Load persisted recent searches and catalog when modal opens
  useEffect(() => {
    if (!isOpen) return;
    setRecentSearches(readRecentSearches());
    const storedProducts = safeGetStorageArray<Product>("ramya_products", (item) =>
      item && typeof item === "object" && typeof (item as Product).id === "string"
        ? (item as Product)
        : null
    );
    if (storedProducts.length > 0) {
      setProducts(storedProducts);
    }
  }, [isOpen]);

  // Debounce search input by 250ms (reset immediately when emptied)
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setDebouncedQuery("");
      return;
    }

    const timer = window.setTimeout(() => {
      setDebouncedQuery(trimmed);
    }, 250);

    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  // Accessible Escape-to-close, Tab focus trap, and focus restoration
  useEffect(() => {
    if (isOpen) {
      if (!wasOpenRef.current) {
        previousFocusRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";

      const frameId = window.requestAnimationFrame(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        } else {
          const focusables = getFocusableElements(panelRef.current);
          focusables[0]?.focus();
        }
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onCloseRef.current();
          return;
        }
        trapFocusWithinContainer(e, panelRef.current);
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.cancelAnimationFrame(frameId);
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }

    document.body.style.overflow = "";
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      setSearchQuery("");
      setDebouncedQuery("");
      const triggerEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (triggerEl && triggerEl.isConnected) {
        window.requestAnimationFrame(() => triggerEl.focus());
      }
    }
  }, [isOpen]);

  const saveRecentSearch = (term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setRecentSearches((prev) => {
      const next = [
        cleaned,
        ...prev.filter((item) => item.toLowerCase() !== cleaned.toLowerCase()),
      ].slice(0, MAX_RECENT_SEARCHES);
      safeSetStorageJSON(RECENT_SEARCHES_KEY, next);
      return next;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    safeRemoveStorageItem(RECENT_SEARCHES_KEY);
  };

  const handleSelectRecentSearch = (term: string) => {
    setSearchQuery(term);
    setDebouncedQuery(term);
    saveRecentSearch(term);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setDebouncedQuery(trimmed);
    saveRecentSearch(trimmed);
  };

  const searchResults = useMemo(() => {
    if (!debouncedQuery) return [];
    return products.filter(
      (p) => p.isPublished !== false && matchesProductQuery(p, debouncedQuery)
    );
  }, [products, debouncedQuery]);

  const trimmedInput = searchQuery.trim();
  const isDebouncing = trimmedInput.length > 0 && trimmedInput !== debouncedQuery;
  const hasEmptyInput = trimmedInput.length === 0;

  const whatsappInquiryHref = `${SOCIAL_LINKS.whatsapp.url}?text=${encodeURIComponent(
    `Hello Ramya Designs Studio! I searched for "${debouncedQuery}" on your website and would love to ask about similar dresses.`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-charcoal-900/40 backdrop-blur-sm"
          />
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative w-full max-w-xl bg-blush-50 rounded-2xl shadow-elevated border border-tulip-200 p-6 z-10 max-h-[85vh] flex flex-col overflow-hidden focus:outline-none"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4 shrink-0">
              <h2 id={titleId} className="font-serif text-xl text-charcoal-900">
                Search Dresses
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full text-charcoal-500 hover:text-charcoal-900 hover:bg-tulip-100/60 transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <form onSubmit={handleSubmit} className="relative shrink-0">
              <Search className="w-5 h-5 absolute left-3.5 top-3.5 text-rose-400 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                aria-label="Search dresses, party wear, fabrics, and collections"
                placeholder="Search dresses, party wear, fabrics, collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 bg-white rounded-xl border border-rose-200 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-tulip-200/50 text-sm font-sans text-charcoal-900 shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setDebouncedQuery("");
                    inputRef.current?.focus();
                  }}
                  className="p-1 rounded-full text-charcoal-400 hover:text-charcoal-800 absolute right-3 top-2.5 transition-colors"
                  aria-label="Clear search input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>

            {/* Body: Empty State OR Debouncing OR Matching Results OR No Results */}
            <div className="mt-5 flex-1 overflow-y-auto pr-0.5 scrollbar-thin">
              {hasEmptyInput ? (
                <div className="space-y-5">
                  {/* Popular Searches */}
                  <div>
                    <h3 className="text-xs font-sans uppercase tracking-wider font-semibold text-charcoal-700 mb-2.5 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                      <span>Popular searches</span>
                    </h3>
                    <div className="flex flex-wrap gap-2 text-xs font-sans">
                      {POPULAR_SEARCHES.map((item) => (
                        <Link
                          key={item.label}
                          href={`/shop?category=${encodeURIComponent(item.category)}`}
                          onClick={() => {
                            saveRecentSearch(item.label);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-full bg-tulip-100/80 hover:bg-rose-100 text-rose-700 border border-tulip-200/70 transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Recent Searches (localStorage, max 5) */}
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <h3 className="text-xs font-sans uppercase tracking-wider font-semibold text-charcoal-700 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-charcoal-500" />
                        <span>Recent searches</span>
                      </h3>
                      {recentSearches.length > 0 && (
                        <button
                          type="button"
                          onClick={clearRecentSearches}
                          className="text-[11px] font-sans text-charcoal-500 hover:text-rose-600 transition-colors"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    {recentSearches.length > 0 ? (
                      <div className="flex flex-wrap gap-2 text-xs font-sans">
                        {recentSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => handleSelectRecentSearch(term)}
                            className="px-3 py-1.5 rounded-full bg-white hover:bg-tulip-50 text-charcoal-700 hover:text-rose-600 border border-tulip-200 transition-colors"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs font-sans text-charcoal-500">
                        Your recent searches will appear here.
                      </p>
                    )}
                  </div>
                </div>
              ) : isDebouncing ? (
                <div className="py-8 text-center text-xs font-sans text-charcoal-500">
                  Searching dresses...
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-2.5">
                  <p className="text-[11px] font-sans text-charcoal-500">
                    {searchResults.length} dress{searchResults.length === 1 ? "" : "es"} matching{" "}
                    <span className="font-medium text-charcoal-800">&apos;{debouncedQuery}&apos;</span>
                  </p>
                  <div className="divide-y divide-tulip-100 rounded-xl bg-white border border-tulip-200 overflow-hidden">
                    {searchResults.map((product) => {
                      const activePrice = product.discountedPriceInr || product.basePriceInr;
                      const primaryImage = product.images[0]?.imageUrl || "";
                      const colorSummary = product.colors?.map((c) => c.name).join(", ");
                      const metaSummary = [
                        product.collectionName,
                        product.fabric,
                        product.occasion,
                        colorSummary,
                      ]
                        .filter(Boolean)
                        .join(" · ");

                      return (
                        <Link
                          key={product.id}
                          href={`/product/${product.slug}`}
                          onClick={() => {
                            saveRecentSearch(debouncedQuery);
                            onClose();
                          }}
                          className="flex items-center gap-3.5 p-3 hover:bg-tulip-50/70 transition-colors group"
                        >
                          <div className="relative aspect-[4/5] w-14 rounded-lg overflow-hidden bg-[#FFF8F8] shrink-0 border border-tulip-200/70">
                            {primaryImage && (
                              <Image
                                src={primaryImage}
                                alt={product.name}
                                fill
                                className="object-cover object-top"
                                sizes="56px"
                              />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-serif text-base text-charcoal-900 group-hover:text-rose-600 transition-colors truncate">
                              <HighlightedText text={product.name} query={debouncedQuery} />
                            </p>
                            {product.tagline && (
                              <p className="font-sans text-xs text-charcoal-600 truncate mt-0.5">
                                <HighlightedText text={product.tagline} query={debouncedQuery} />
                              </p>
                            )}
                            {metaSummary && (
                              <p className="font-sans text-[11px] text-charcoal-500 truncate mt-0.5">
                                <HighlightedText text={metaSummary} query={debouncedQuery} />
                              </p>
                            )}
                          </div>
                          <div className="text-right shrink-0 flex items-center gap-2">
                            <Price
                              amount={activePrice}
                              size="sm"
                              className={!isComingSoon ? "font-serif text-sm font-medium text-charcoal-900" : undefined}
                            />
                            <ArrowRight className="w-3.5 h-3.5 text-charcoal-400 group-hover:text-rose-600 transition-colors" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="py-8 px-4 text-center rounded-2xl bg-white border border-tulip-200 space-y-4">
                  <div className="space-y-1">
                    <p className="font-serif text-xl text-charcoal-900">
                      No results for &apos;{debouncedQuery}&apos;
                    </p>
                    <p className="font-sans text-xs text-charcoal-500 max-w-sm mx-auto">
                      Looking for a specific color, silhouette, or custom stitch? Send us your request on WhatsApp.
                    </p>
                  </div>
                  <a
                    href={whatsappInquiryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      saveRecentSearch(debouncedQuery);
                      onClose();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-sans text-xs font-medium shadow-soft transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Ask us on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>

            {/* Footer Hint */}
            <div className="mt-4 pt-3 border-t border-tulip-200/70 flex items-center justify-between text-[11px] font-sans text-charcoal-500 shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white border border-tulip-200 rounded text-charcoal-700 shadow-xs">
                  Esc
                </kbd>{" "}
                <span>to close</span>
              </span>
              {debouncedQuery && searchResults.length > 0 && (
                <Link
                  href="/shop"
                  onClick={() => {
                    saveRecentSearch(debouncedQuery);
                    onClose();
                  }}
                  className="text-rose-600 hover:underline font-medium"
                >
                  Browse All Dresses &rarr;
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
