"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:py-20">
      <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a6b3b] uppercase">
        CLIENT CONCIERGE
      </p>
      <h1 className="mt-2 text-3xl font-normal text-[#171412]">
        Contact HRIDOM
      </h1>
      <p className="mt-2.5 text-xs leading-relaxed text-[#6f675f] sm:text-sm">
        Reach our client care desk at care@hridom.com or +880 1711-004820, or
        send us a direct inquiry below.
      </p>

      {sent ? (
        <div className="mt-8 border border-[#d6c9b8] bg-[#f8f4ee] p-7 text-xs text-[#171412]">
          Thank you for writing to HRIDOM. Our concierge team will respond
          within one business day.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-8 space-y-4 border border-[#e6dfd5] bg-[#f8f4ee]/65 p-7"
        >
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
              Full Name
            </label>
            <input
              type="text"
              required
              className="mt-2 w-full border border-[#ded6ca] bg-white px-4 py-3 text-xs focus:border-[#171412] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
              Email Address
            </label>
            <input
              type="email"
              required
              className="mt-2 w-full border border-[#ded6ca] bg-white px-4 py-3 text-xs focus:border-[#171412] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
              Message
            </label>
            <textarea
              rows={4}
              required
              className="mt-2 w-full border border-[#ded6ca] bg-white px-4 py-3 text-xs focus:border-[#171412] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#171412] py-3.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#2d2620] cursor-pointer"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
}
