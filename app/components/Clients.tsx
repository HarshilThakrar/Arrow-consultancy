"use client";

import React, { useEffect, useState } from 'react';
import { fetchApi, formatMediaUrl } from '../lib/api';

interface ClientLogo {
  id: number;
  image_url: string;
  name?: string;
  sort_order?: number;
}

const Clients = () => {
  const [logos, setLogos] = useState<ClientLogo[]>([]);

  useEffect(() => {
    fetchApi<any[]>('/clients')
      .then((data) => {
        if (Array.isArray(data)) {
          const mapped = data
            .map((c, idx) => ({
              id: c.id ?? idx + 1,
              name: c.name || `Client ${c.id ?? idx + 1}`,
              image_url: formatMediaUrl(c.logo || c.image_url),
              sort_order: c.sort_order ?? idx,
            }))
            .filter((c) => Boolean(c.image_url));

          setLogos(mapped);
        } else {
          setLogos([]);
        }
      })
      .catch((err) => {
        console.error('Failed to load dynamic clients:', err);
        setLogos([]);
      });
  }, []);

  const half = Math.ceil(logos.length / 2);
  const row1 = logos.slice(0, half);
  const row2 = logos.slice(half);

  return (
    <section className="relative w-full bg-[#fdfbf7] border-t border-[#b89565]/20 py-20 md:py-24 overflow-hidden selection:bg-[#b89565] selection:text-white">
      {/* Background Architectural Blueprint Grid Lines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(184, 149, 101, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(184, 149, 101, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-8 h-[2px] bg-[#b89565]" />
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#a07c48] uppercase">
            TRUSTED PARTNERSHIPS
          </span>
          <span className="w-8 h-[2px] bg-[#b89565]" />
        </div>
        <h3 
          className="text-2xl sm:text-3xl md:text-4xl font-light text-zinc-950 tracking-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Collaborating With Leading <span className="italic font-normal text-[#b89565]">Architects & Developers</span>
        </h3>
      </div>

      {/* Tickers Container with Gradient Vignettes on sides */}
      {logos.length > 0 && (
        <div className="relative z-10 w-full overflow-hidden flex flex-col gap-5">
          {/* Left and Right blur fade masks matching gold/white background */}
          <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#fdfbf7] via-[#fdfbf7]/90 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#fdfbf7] via-[#fdfbf7]/90 to-transparent z-20 pointer-events-none" />

          {/* Row 1: Left to Right Marquee */}
          <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
            {[...row1, ...row1].map((client, idx) => (
              <div 
                key={`r1-${client.id}-${idx}`}
                className="group mx-3 px-6 py-4 rounded-2xl bg-white border border-[#b89565]/25 hover:border-[#b89565] flex items-center justify-center shadow-xs hover:shadow-[0_8px_20px_rgba(184,149,101,0.15)] transition-all duration-300 cursor-pointer w-44 h-24 shrink-0"
              >
                <img
                  src={client.image_url}
                  alt={`Client ${client.id}`}
                  loading="lazy"
                  className="max-h-14 max-w-full w-auto object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 2: Right to Left Marquee */}
          <div className="flex w-max animate-marquee-right hover:[animation-play-state:paused]">
            {[...row2, ...row2].map((client, idx) => (
              <div 
                key={`r2-${client.id}-${idx}`}
                className="group mx-3 px-6 py-4 rounded-2xl bg-white border border-[#b89565]/25 hover:border-[#b89565] flex items-center justify-center shadow-xs hover:shadow-[0_8px_20px_rgba(184,149,101,0.15)] transition-all duration-300 cursor-pointer w-44 h-24 shrink-0"
              >
                <img
                  src={client.image_url}
                  alt={`Client ${client.id}`}
                  loading="lazy"
                  className="max-h-14 max-w-full w-auto object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Clients;
