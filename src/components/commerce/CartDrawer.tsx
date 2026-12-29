"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import { BundleContents } from "@/components/commerce/BundleContents";
import { useCart } from "@/store/cart";

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const closeCart = useCart((s) => s.closeCart);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Your bundle"
        >
          <div
            className="absolute inset-0 bg-paper/80"
            onClick={closeCart}
          />

          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-subtle bg-surface shadow-card"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-center justify-between border-b border-subtle p-5">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-heading">
                <ShoppingBag size={18} className="text-lavender" /> Your bundle
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-body hover:bg-surface-2 hover:text-heading"
              >
                <X size={20} />
              </button>
            </header>

            <div className="flex min-h-0 flex-1 flex-col p-5">
              <BundleContents onLeave={closeCart} />
              <Link
                href="/bundles"
                onClick={closeCart}
                className="mt-3 text-center text-sm font-bold text-lavender hover:text-burgundy"
              >
                Add more packs
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
