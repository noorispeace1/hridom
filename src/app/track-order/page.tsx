"use client";

import { useState } from "react";
import { PackageCheck } from "lucide-react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [statusChecked, setStatusChecked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setStatusChecked(true);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:py-20">
      <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a6b3b] uppercase">
        ORDER STATUS
      </p>
      <h1 className="mt-2 text-3xl font-normal text-[#171412]">
        Track Your HRIDOM Order
      </h1>
      <p className="mt-2.5 text-xs leading-relaxed text-[#6f675f] sm:text-sm">
        Enter your HRIDOM order reference number and phone number to inspect
        real-time dispatch progress.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-5 border border-[#e6dfd5] bg-[#f8f4ee]/65 p-7"
      >
        <div>
          <label
            htmlFor="order-id"
            className="block text-[10px] font-semibold tracking-[0.18em] uppercase"
          >
            Order Reference
          </label>
          <input
            id="order-id"
            type="text"
            required
            placeholder="e.g. HR-2026-4812"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="mt-2 w-full border border-[#ded6ca] bg-white px-4 py-3 text-xs focus:border-[#171412] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-[10px] font-semibold tracking-[0.18em] uppercase"
          >
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            required
            placeholder="+880 17XX-XXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full border border-[#ded6ca] bg-white px-4 py-3 text-xs focus:border-[#171412] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#171412] py-3.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#2d2620] cursor-pointer"
        >
          Check Dispatch Status
        </button>
      </form>

      {statusChecked && (
        <div className="mt-6 border border-[#d6c9b8] bg-[#fcfaf7] p-6">
          <div className="flex items-center gap-3">
            <PackageCheck className="h-5 w-5 stroke-[1.5] text-[#9a6b3b]" />
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase">
                Order {orderId.toUpperCase()} — Quality Checked &amp; Dispatched
              </p>
              <p className="mt-1 text-xs text-[#6f675f]">
                Dispatched from Banani Atelier Hub. Expected delivery within 24
                hours.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
