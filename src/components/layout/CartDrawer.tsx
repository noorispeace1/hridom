"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatBDT } from "@/lib/format";
import { useState } from "react";

export function CartDrawer() {
  const {
    cart,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
    setTimeout(() => {
      setCheckedOut(false);
      setIsCartOpen(false);
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#fcfaf7] text-[#171412] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e6dfd5] px-6 py-5">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase">
            Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
          </span>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="p-1 text-[#171412]/70 hover:text-[#171412] cursor-pointer"
          >
            <X className="h-5 w-5 stroke-[1.4]" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#171412] text-white">
                <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
              </div>
              <p className="text-sm font-medium tracking-[0.12em] uppercase">
                Order Placed — HRIDOM
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#6f675f]">
                Thank you for choosing HRIDOM. Your curated pieces are being
                prepared for dispatch.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-4 h-9 w-9 stroke-[1.2] text-[#a59a8d]" />
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#3a342e]">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-xs text-[#6f675f]">
                Explore our new arrivals in HRIDOM Men, SOFIRA Women, and PAPPA
                Kids.
              </p>
              <Link
                href="/category/men"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 border border-[#171412] px-6 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors hover:bg-[#171412] hover:text-white"
              >
                Explore Men&apos;s Edit
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-4 border-b border-[#ece6dd] pb-5"
                >
                  <Link
                    href={`/product/${item.product.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="relative h-28 w-22 shrink-0 overflow-hidden bg-[#f4efe8]"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.title}
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-xs font-medium leading-snug text-[#171412] hover:underline"
                        >
                          {item.product.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.product.id,
                              item.size,
                              item.color
                            )
                          }
                          aria-label="Remove item"
                          className="text-[#8a7d6f] hover:text-[#171412] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                        </button>
                      </div>
                      <p className="mt-1 text-[11px] text-[#6f675f]">
                        Size: {item.size} · {item.color}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#ded6ca]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              -1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-[#3a342e] hover:bg-[#f4efe8] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              1
                            )
                          }
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-[#3a342e] hover:bg-[#f4efe8] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-xs font-medium">
                        {formatBDT(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !checkedOut && (
          <div className="border-t border-[#e6dfd5] bg-[#f8f4ee] px-6 py-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
              <span className="text-[#6f675f]">Subtotal</span>
              <span className="text-sm font-semibold">{formatBDT(subtotal)}</span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#7c7369]">
              Complimentary express shipping across Dhaka on orders over ৳ 5,000.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full bg-[#171412] py-3.5 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#312822] cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
