import React, { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  Users,
  Award,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  Ticket,
} from "lucide-react";
import { eventCategories, eventsData } from "@/data/events";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightbox, setLightbox] = useState(null); // { images: [], index: 0, title: "" }

  const filteredEvents =
    selectedCategory === "All"
      ? eventsData
      : eventsData.filter((ev) => ev.category === selectedCategory);

  const openLightbox = (images, index, title) => {
    setLightbox({ images, index, title });
  };

  const closeLightbox = () => {
    setLightbox(null);
  };

  const showPrevImage = () => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index - 1 + prev.images.length) % prev.images.length;
      return { ...prev, index: nextIndex };
    });
  };

  const showNextImage = () => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index + 1) % prev.images.length;
      return { ...prev, index: nextIndex };
    });
  };

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrevImage();
      if (e.key === "ArrowRight") showNextImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  return (
    <>
      <Head>
        <title>Events &amp; Cultural Initiatives | Ekarth Foundation</title>
        <meta
          name="description"
          content="Explore Ekarth Foundation's events including Bhavgeet: Ek Smaranranjan, Pt. Rohini Bhate Nrutya Mahotsav, and Scholarship & Raincoat Distribution Programmes."
        />
      </Head>

      {/* Hero Section */}
      <section className="pt-28 pb-14 bg-[#f8fced] px-4 sm:px-6 lg:px-12 font-manrope border-b border-green-900/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full bg-[#e8f79a]/75 text-green-900 text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Events &amp; Community Milestones
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-gray-900 leading-tight">
                Celebrating Culture. <br />
                <span className="italic font-medium text-green-900">
                  Empowering Education.
                </span>
              </h1>
            </div>

            <div className="max-w-xl text-gray-700 font-light text-base sm:text-lg leading-relaxed">
              <p>
                From preserving Maharashtra&apos;s timeless classical dance and
                Marathi musical traditions to equipping deserving students for
                school, explore the programmes and gatherings led and supported
                by Ekarth Foundation.
              </p>
            </div>
          </div>

          {/* Highlight Metrics + Filter Tabs */}
          <div className="mt-10 pt-8 border-t border-green-900/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-2.5">
              {eventCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-5 py-2.5 rounded-xl rounded-r-3xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-green-800 text-white shadow-sm"
                        : "bg-white text-gray-700 border border-gray-300 hover:border-green-800 hover:text-green-900"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-green-900 font-medium">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-green-900/15">
                <Users className="w-4 h-4 text-green-800" />
                750+ Classical Dancers Featured
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-green-900/15">
                <Award className="w-4 h-4 text-green-800" />
                Scholarships for Students &amp; Gurus
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview Cards */}
      <section className="bg-[#f5f3ed] py-12 px-4 sm:px-6 lg:px-12 font-manrope">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <a
                key={event.id}
                href={`#${event.id}`}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-900/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#162b1b]">
                  <img
                    src={event.coverImage}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#edffaa] text-[#162b1b] text-xs font-semibold shadow-sm">
                      {event.category}
                    </span>
                  </div>
                  {event.govtLogo && (
                    <div
                      title={event.govtLogoAlt}
                      className="absolute top-3 right-3 h-12 w-12 rounded-xl bg-white/95 backdrop-blur-sm p-1.5 shadow-md border border-amber-200/80 flex items-center justify-center"
                    >
                      <img
                        src={event.govtLogo}
                        alt={event.govtLogoAlt}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-green-800 font-semibold uppercase tracking-wider mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{event.date}</span>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 group-hover:text-green-800 transition-colors leading-snug">
                      {event.title}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-3 leading-relaxed">
                      {event.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3 text-xs font-semibold text-green-900">
                    <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Event Sections */}
      <div className="font-manrope">
        {filteredEvents.map((event, idx) => {
          const isDark = idx % 2 === 0;

          return (
            <section
              key={event.id}
              id={event.id}
              className={`py-16 sm:py-20 px-4 sm:px-6 lg:px-12 scroll-mt-24 ${
                isDark
                  ? "bg-[#162b1b] text-white"
                  : "bg-[#f8fced] text-gray-900 border-t border-b border-green-900/10"
              }`}
            >
              <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-current/15">
                  <div className="max-w-4xl">
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span
                        className={`px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                          isDark
                            ? "bg-[#edffaa] text-[#162b1b]"
                            : "bg-green-800 text-white"
                        }`}
                      >
                        {event.category}
                      </span>
                      <span
                        className={`px-3.5 py-1 rounded-full text-xs font-medium border ${
                          isDark
                            ? "border-[#edffaa]/40 text-[#edffaa]"
                            : "border-green-900/25 text-green-900 bg-white"
                        }`}
                      >
                        {event.status}
                      </span>
                    </div>

                    {event.govtLogo && (
                      <div
                        className={`inline-flex items-center gap-3.5 px-4 py-2.5 mb-5 rounded-2xl border shadow-sm ${
                          isDark
                            ? "bg-white/10 border-[#edffaa]/30 text-white"
                            : "bg-white border-green-900/15 text-gray-900"
                        }`}
                      >
                        <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl bg-white p-1.5 shadow-sm border border-amber-200/80 shrink-0 flex items-center justify-center">
                          <img
                            src={event.govtLogo}
                            alt={event.govtLogoAlt}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="pr-1">
                          <p
                            className={`text-[11px] font-semibold uppercase tracking-widest ${
                              isDark ? "text-[#edffaa]" : "text-green-800"
                            }`}
                          >
                            In Collaboration With
                          </p>
                          <p className="text-sm sm:text-base font-semibold leading-snug">
                            {event.govtLogoLabel}
                          </p>
                          <p
                            className={`text-xs ${
                              isDark ? "text-gray-300" : "text-gray-600"
                            }`}
                          >
                            Ministry &amp; Directorate of Cultural Affairs
                          </p>
                        </div>
                      </div>
                    )}

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight">
                      {event.title}
                    </h2>
                    {event.subtitle && (
                      <p
                        className={`mt-3 text-lg sm:text-xl font-medium ${
                          isDark ? "text-[#edffaa]" : "text-green-800"
                        }`}
                      >
                        {event.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Quick Details Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:min-w-[360px]">
                    <div
                      className={`p-3.5 rounded-2xl border ${
                        isDark
                          ? "bg-white/5 border-white/15"
                          : "bg-white border-green-900/15"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs opacity-75 mb-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Date</span>
                      </div>
                      <p className="text-sm font-semibold">{event.date}</p>
                    </div>
                    <div
                      className={`p-3.5 rounded-2xl border ${
                        isDark
                          ? "bg-white/5 border-white/15"
                          : "bg-white border-green-900/15"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs opacity-75 mb-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Schedule</span>
                      </div>
                      <p className="text-sm font-semibold">{event.time}</p>
                    </div>
                    <div
                      className={`p-3.5 rounded-2xl border ${
                        isDark
                          ? "bg-white/5 border-white/15"
                          : "bg-white border-green-900/15"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs opacity-75 mb-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Venue</span>
                      </div>
                      <p className="text-sm font-semibold">{event.venue}</p>
                    </div>
                    <div
                      className={`p-3.5 rounded-2xl border ${
                        isDark
                          ? "bg-white/5 border-white/15"
                          : "bg-white border-green-900/15"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs opacity-75 mb-1">
                        <Ticket className="w-3.5 h-3.5" />
                        <span>Access / Reach</span>
                      </div>
                      <p className="text-sm font-semibold">{event.entry}</p>
                    </div>
                  </div>
                </div>

                {/* Main Content Grid */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left Narrative & Details */}
                  <div className="lg:col-span-7 space-y-6">
                    <div
                      className={`space-y-4 text-base sm:text-lg leading-relaxed font-light ${
                        isDark ? "text-gray-200" : "text-gray-700"
                      }`}
                    >
                      {event.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Optional Subsections (e.g., 750 dancers, Supporting Gurus) */}
                    {event.sections && event.sections.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                        {event.sections.map((sec, sIdx) => (
                          <div
                            key={sIdx}
                            className={`p-5 rounded-2xl border ${
                              isDark
                                ? "bg-white/5 border-[#2b4c33]"
                                : "bg-white border-green-900/15"
                            }`}
                          >
                            <h3
                              className={`text-lg font-semibold mb-2 ${
                                isDark ? "text-[#edffaa]" : "text-green-900"
                              }`}
                            >
                              {sec.heading}
                            </h3>
                            <p
                              className={`text-sm leading-relaxed ${
                                isDark ? "text-gray-200" : "text-gray-700"
                              }`}
                            >
                              {sec.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 4-Year Journey if present */}
                    {event.journey && event.journey.length > 0 && (
                      <div
                        className={`p-6 rounded-3xl border ${
                          isDark
                            ? "bg-white/5 border-white/15"
                            : "bg-white border-green-900/15"
                        }`}
                      >
                        <h3
                          className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                            isDark ? "text-[#edffaa]" : "text-green-900"
                          }`}
                        >
                          4-Year Cultural Journey
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {event.journey.map((item, jIdx) => (
                            <div
                              key={jIdx}
                              className={`p-4 rounded-2xl ${
                                isDark ? "bg-[#112215]" : "bg-[#f5f3ed]"
                              }`}
                            >
                              <p
                                className={`text-xs font-semibold uppercase tracking-wide mb-1.5 ${
                                  isDark ? "text-[#edffaa]" : "text-green-800"
                                }`}
                              >
                                {item.phase}
                              </p>
                              <p
                                className={`text-xs sm:text-sm leading-relaxed ${
                                  isDark ? "text-gray-300" : "text-gray-700"
                                }`}
                              >
                                {item.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Eminent Artists if present */}
                    {event.eminentArtists && event.eminentArtists.length > 0 && (
                      <div
                        className={`p-6 rounded-3xl border ${
                          isDark
                            ? "bg-white/5 border-white/15"
                            : "bg-white border-green-900/15"
                        }`}
                      >
                        <h3
                          className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                            isDark ? "text-[#edffaa]" : "text-green-900"
                          }`}
                        >
                          Eminent Artists Who Graced the Stage
                        </h3>
                        <div className="flex flex-wrap gap-2.5">
                          {event.eminentArtists.map((artist, aIdx) => (
                            <div
                              key={aIdx}
                              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm border ${
                                isDark
                                  ? "bg-[#112215] border-[#2b4c33] text-gray-100"
                                  : "bg-[#f5f3ed] border-green-900/10 text-gray-800"
                              }`}
                            >
                              <span className="font-semibold">{artist.name}</span>
                              <span className="opacity-70"> · {artist.city}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Impact Highlights */}
                    <div
                      className={`p-6 rounded-3xl border ${
                        isDark
                          ? "bg-[#112215] border-[#2b4c33]"
                          : "bg-white border-green-900/15"
                      }`}
                    >
                      <h3
                        className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                          isDark ? "text-[#edffaa]" : "text-green-900"
                        }`}
                      >
                        Impact &amp; Key Highlights
                      </h3>
                      <ul className="space-y-3">
                        {event.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-3">
                            <CheckCircle2
                              className={`w-5 h-5 shrink-0 mt-0.5 ${
                                isDark ? "text-[#edffaa]" : "text-green-800"
                              }`}
                            />
                            <span
                              className={`text-sm sm:text-base ${
                                isDark ? "text-gray-200" : "text-gray-800"
                              }`}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Partners & Organisers */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {event.partners.map((partner, ptIdx) => (
                        <div
                          key={ptIdx}
                          className={`p-4 rounded-2xl border ${
                            isDark
                              ? "bg-white/5 border-white/10"
                              : "bg-[#f5f3ed] border-gray-900/10"
                          }`}
                        >
                          <p
                            className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
                              isDark ? "text-[#edffaa]" : "text-green-800"
                            }`}
                          >
                            {partner.role}
                          </p>
                          <p
                            className={`text-sm leading-snug ${
                              isDark ? "text-gray-200" : "text-gray-800"
                            }`}
                          >
                            {partner.name}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Closing Quote */}
                    <div
                      className={`p-5 rounded-2xl border-l-4 ${
                        isDark
                          ? "bg-white/5 border-[#edffaa] text-[#edffaa]"
                          : "bg-[#e8f79a]/40 border-green-800 text-green-950"
                      }`}
                    >
                      <p className="text-base sm:text-lg font-medium italic">
                        &ldquo;{event.closingLine}&rdquo;
                      </p>
                    </div>
                  </div>

                  {/* Right Photo Gallery */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${
                          isDark ? "text-[#edffaa]" : "text-green-900"
                        }`}
                      >
                        <Images className="w-4 h-4" />
                        Event Gallery ({event.gallery.length}{" "}
                        {event.gallery.length === 1 ? "Photo" : "Photos"})
                      </span>
                      <span className="text-xs opacity-70">
                        Click any photo to enlarge
                      </span>
                    </div>

                    {/* Featured / Primary Visual */}
                    <button
                      type="button"
                      onClick={() => openLightbox(event.gallery, 0, event.title)}
                      className="group relative block w-full overflow-hidden rounded-3xl border border-current/15 shadow-lg text-left focus:outline-none focus:ring-2 focus:ring-[#edffaa]"
                    >
                      <div
                        className={`w-full overflow-hidden bg-black/20 ${
                          event.gallery.length === 1 ? "aspect-square" : "aspect-[4/3]"
                        }`}
                      >
                        <img
                          src={event.gallery[0].src}
                          alt={event.gallery[0].alt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 bg-black/60 backdrop-blur-sm text-white">
                        <p className="text-xs sm:text-sm leading-snug">
                          {event.gallery[0].caption}
                        </p>
                      </div>
                    </button>

                    {/* Additional Thumbnails Grid */}
                    {event.gallery.length > 1 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                        {event.gallery.slice(1).map((photo, gIdx) => (
                          <button
                            key={gIdx}
                            type="button"
                            onClick={() =>
                              openLightbox(event.gallery, gIdx + 1, event.title)
                            }
                            className="group relative overflow-hidden rounded-2xl border border-current/15 shadow-sm text-left focus:outline-none focus:ring-2 focus:ring-[#edffaa]"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-black/20">
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA Banner */}
      <section className="bg-[#f5f3ed] py-16 px-4 sm:px-6 lg:px-12 font-manrope">
        <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-[#162b1b] text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-lg">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#edffaa] mb-2">
              Support Our Mission
            </p>
            <h2 className="text-3xl sm:text-4xl font-light leading-tight">
              Partner With Ekarth Foundation for Future Events &amp; Scholarships
            </h2>
            <p className="mt-3 text-gray-300 font-light text-base sm:text-lg leading-relaxed">
              Help us reach more deserving students with educational assistance
              and keep Maharashtra&apos;s cultural heritage thriving for
              generations to come.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/donate"
              className="bg-[#edffaa] hover:bg-[#e1f592] text-[#162b1b] px-7 py-3.5 rounded-xl rounded-r-3xl font-semibold text-sm sm:text-base transition-colors shadow-sm"
            >
              Donate Now
            </Link>
            <Link
              href="/contact"
              className="border border-white/40 hover:border-[#edffaa] hover:text-[#edffaa] text-white px-7 py-3.5 rounded-xl rounded-r-3xl font-medium text-sm sm:text-base transition-colors"
            >
              Collaborate With Us
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 font-manrope"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full bg-[#162b1b] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 text-white">
              <div>
                <p className="text-xs text-[#edffaa] font-semibold uppercase tracking-wider">
                  {lightbox.title}
                </p>
                <p className="text-xs text-gray-300 mt-0.5">
                  Photo {lightbox.index + 1} of {lightbox.images.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[75vh]">
              <img
                src={lightbox.images[lightbox.index].src}
                alt={lightbox.images[lightbox.index].alt}
                className="max-h-[75vh] w-auto object-contain"
              />

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevImage}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextImage}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {lightbox.images[lightbox.index].caption && (
              <div className="px-6 py-4 text-sm text-gray-200 border-t border-white/10">
                {lightbox.images[lightbox.index].caption}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
