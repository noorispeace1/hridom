"use client";

import { useState } from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import { STORE_LOCATIONS } from "@/data/navigation";

const CITIES = ["All", "Dhaka", "Chattogram", "Sylhet"];

export default function StoresPage() {
  const [city, setCity] = useState("All");

  const filtered =
    city === "All"
      ? STORE_LOCATIONS
      : STORE_LOCATIONS.filter((s) => s.city === city);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9a6b3b] uppercase">
        BOUTIQUES &amp; FLAGSHIPS
      </p>
      <h1 className="mt-2 text-3xl font-normal tracking-[-0.01em] text-[#171412] sm:text-4xl">
        Find an HRIDOM Store
      </h1>
      <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#6f675f] sm:text-sm">
        Experience personalized tailoring, private appointments, and our full
        HRIDOM, SOFIRA, and PAPPA collections in person.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {CITIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCity(c)}
            className={`border px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              city === c
                ? "border-[#171412] bg-[#171412] text-white"
                : "border-[#ded6ca] bg-[#fcfaf7] text-[#3a342e] hover:border-[#171412]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((store) => (
          <article
            key={store.id}
            className="flex flex-col justify-between border border-[#e6dfd5] bg-[#f8f4ee]/65 p-7"
          >
            <div>
              <span className="inline-block border border-[#d6c9b8] px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-[#9a6b3b] uppercase">
                {store.type} · {store.city}
              </span>
              <h2 className="mt-3 text-base font-medium text-[#171412]">
                {store.name}
              </h2>

              <div className="mt-4 space-y-2.5 text-xs text-[#5c544b]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[1.5] text-[#171412]" />
                  <span>{store.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 stroke-[1.5] text-[#171412]" />
                  <span>{store.phone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-3.5 w-3.5 shrink-0 stroke-[1.5] text-[#171412]" />
                  <span>{store.hours}</span>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
