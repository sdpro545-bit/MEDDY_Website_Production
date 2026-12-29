import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteContent } from "@/content/siteContent";
import { Mail, MapPin, ArrowUpRight, Phone, MessageSquare } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A2026] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">
          {/* Brand & Address Column */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-11 h-11 flex-shrink-0">
                <Image
                  src="/brand/logo-footer.png"
                  alt="MEDDY Global Solutions Logo"
                  width={44}
                  height={44}
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold tracking-tight text-xl text-white">
                  MEDDY GLOBAL
                </span>
                <span className="text-xs font-normal tracking-widest text-[#0CA3DC] uppercase">
                  SOLUTIONS LTD
                </span>
              </div>
            </Link>

            <p className="text-white/70 text-sm max-w-md leading-relaxed">
              {siteContent.footer.summary}
            </p>

            <div className="pt-2 space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0CA3DC] flex-shrink-0 mt-1" />
                <a
                  href={siteContent.company.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-snug text-white/70 hover:text-[#0CA3DC] transition-colors"
                >
                  {siteContent.company.address.formatted}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Phone className="w-4 h-4 text-[#0CA3DC] flex-shrink-0" />
                <a
                  href={`tel:${siteContent.company.phoneRaw}`}
                  className="text-white/80 hover:text-[#0CA3DC] transition-colors"
                >
                  {siteContent.company.phone}
                </a>
                <span className="text-white/40 hidden sm:inline">&bull;</span>
                <span className="text-white/70">{siteContent.company.contactName}</span>
              </div>
              <div className="flex items-start gap-3 min-w-0">
                <Mail className="w-4 h-4 text-[#0CA3DC] flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${siteContent.company.email}`}
                  className="text-white/80 hover:text-[#0CA3DC] transition-colors break-all min-w-0"
                >
                  {siteContent.company.email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-white/50">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteContent.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#0CA3DC] transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services Menu */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-white/50">
              Core Technical Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteContent.services.items.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-[#0CA3DC] hover:text-[#087FB5] font-medium text-xs tracking-wide uppercase pt-1 inline-block"
                >
                  View All 15 Services →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip: Copyright & Verified Status */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50 gap-4 text-center md:text-left">
          <p>© {currentYear} {siteContent.company.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2">
            <Link href="/hsse" className="hover:text-white/80 transition-colors">
              HSSE Policy
            </Link>
            <Link href="/contact" className="hover:text-white/80 transition-colors">
              Contact & Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

