"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function AccountPage() {
  const { isSignedIn, userEmail, signInDemo, signOutDemo, wishlistCount, cartCount } =
    useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    signInDemo(email.trim());
    setPassword("");
  };

  if (isSignedIn) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a6b3b] uppercase">
          MEMBER PROFILE
        </p>
        <h1 className="mt-2 text-3xl font-normal text-[#171412]">
          Welcome to HRIDOM
        </h1>
        <p className="mt-2 text-xs text-[#6f675f]">Signed in as {userEmail}</p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <Link
            href="/wishlist"
            className="border border-[#e6dfd5] bg-[#f8f4ee]/65 p-6 transition-colors hover:border-[#171412]"
          >
            <p className="text-[10px] tracking-[0.18em] text-[#8a7d6f] uppercase">
              Wishlist
            </p>
            <p className="mt-2 text-2xl font-normal">{wishlistCount}</p>
          </Link>
          <Link
            href="/track-order"
            className="border border-[#e6dfd5] bg-[#f8f4ee]/65 p-6 transition-colors hover:border-[#171412]"
          >
            <p className="text-[10px] tracking-[0.18em] text-[#8a7d6f] uppercase">
              Bag Items
            </p>
            <p className="mt-2 text-2xl font-normal">{cartCount}</p>
          </Link>
        </div>

        <button
          type="button"
          onClick={signOutDemo}
          className="mt-8 border border-[#171412] px-6 py-3 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors hover:bg-[#171412] hover:text-white cursor-pointer"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6 lg:py-24">
      <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a6b3b] uppercase">
        CLIENT ACCESS
      </p>
      <h1 className="mt-2 text-3xl font-normal text-[#171412]">Sign In</h1>
      <p className="mt-2 text-xs text-[#6f675f]">
        Access your HRIDOM wishlist, saved addresses, and seasonal previews.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-4 border border-[#e6dfd5] bg-[#f8f4ee]/65 p-7"
      >
        <div>
          <label
            htmlFor="email"
            className="block text-[10px] font-semibold tracking-[0.18em] uppercase"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="mt-2 w-full border border-[#ded6ca] bg-white px-4 py-3 text-xs focus:border-[#171412] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block text-[10px] font-semibold tracking-[0.18em] uppercase"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-2 w-full border border-[#ded6ca] bg-white px-4 py-3 text-xs focus:border-[#171412] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-[#171412] py-3.5 text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#2d2620] cursor-pointer"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
