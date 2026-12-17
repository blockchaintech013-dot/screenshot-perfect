
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Compass,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";

import aboutImage from "@/assets/afamy-about.jpg.asset.json";
import breakfastImage from "@/assets/afamy-breakfast.jpg.asset.json";
import doubleRoomImage from "@/assets/afamy-double-room.jpg.asset.json";
import heroImage from "@/assets/afamy-hero.jpg.asset.json";
import singleRoomImage from "@/assets/afamy-single-room.jpg.asset.json";
import surroundingsImage from "@/assets/afamy-surroundings.jpg.asset.json";
import twinRoomImage from "@/assets/afamy-twin-room.jpg.asset.json";

const hotelPhone = "tel:+254722444247";
const whatsappBase = "https://wa.me/254722444247";

const bookingMessage =
  "Hello Afamy Serenity Hotel. I would like to enquire about making a reservation. Kindly share your room availability, rates, and booking requirements.";

const mapsSearchUrl =
  "https://www.google.com/maps/search/?api=1&query=Afamy+Serenity+Hotel+Village+Inn+Kitale";

const mapsEmbedUrl =
  "https://maps.google.com/maps?q=Afamy%20Serenity%20Hotel%20Village%20Inn%20Kitale&t=&z=14&ie=UTF8&iwloc=&output=embed";

const navItems = [
  ["About Us", "about"],
  ["Accommodation", "accommodation"],
  ["Breakfast", "breakfast"],
  ["Gallery", "gallery"],
  ["Location", "location"],
  ["Contact", "contact"],
] as const;

const heroSlides = [
  {
    src: heroImage.url,
    alt: "Afamy Serenity Hotel accommodation",
    label: "Your peaceful escape",
  },
  {
    src: aboutImage.url,
    alt: "Welcoming hotel interior",
    label: "Comfort in every detail",
  },
  {
    src: surroundingsImage.url,
    alt: "Peaceful hotel surroundings",
    label: "A welcoming experience",
  },
  {
    src: doubleRoomImage.url,
    alt: "Comfortable double guest room",
    label: "Rest and unwind",
  },
  {
    src: twinRoomImage.url,
    alt: "Twin guest bedroom",
    label: "Space to feel at home",
  },
  {
    src: breakfastImage.url,
    alt: "Hotel breakfast experience",
    label: "Beautiful mornings",
  },
];

const rooms = [
  {
    name: "Single Room",
    detail: "A restful space for a comfortable stay.",
    image: singleRoomImage.url,
  },
  {
    name: "Double Room",
    detail: "A welcoming room for a peaceful getaway.",
    image: doubleRoomImage.url,
  },
  {
    name: "Twin Room",
    detail: "A comfortable option for travelling together.",
    image: twinRoomImage.url,
  },
] as const;

const galleryImages = [
  {
    src: aboutImage.url,
    alt: "Warm and peaceful hotel interior",
    label: "A quiet corner",
  },
  {
    src: breakfastImage.url,
    alt: "Illustrative breakfast table arrangement",
    label: "Morning moments",
  },
  {
    src: doubleRoomImage.url,
    alt: "Guest bedroom",
    label: "Room to unwind",
  },
  {
    src: surroundingsImage.url,
    alt: "Peaceful guesthouse surroundings",
    label: "A welcoming arrival",
  },
  {
    src: twinRoomImage.url,
    alt: "Twin guest bedroom",
    label: "Thoughtful details",
  },
] as const;

function whatsappLink(message: string) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}

function AfamyMonogram({ size = "normal" }: { size?: "normal" | "small" }) {
  const isSmall = size === "small";

  return (
    <span
      aria-label="Afamy AH monogram"
      className={`relative inline-flex shrink-0 items-center justify-center ${
        isSmall ? "h-11 w-12" : "h-12 w-14"
      }`}
    >
      {/* H — positioned behind the A */}
      <span
        className={`absolute inset-0 flex items-center justify-center font-serif font-bold leading-none text-[#d6ad60]`}
        style={{
          fontSize: isSmall ? "43px" : "49px",
          backgroundImage:
            "linear-gradient(135deg, #fff0b5 5%, #d6ad60 35%, #9d6823 65%, #f5d88e 90%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "0 1px 2px rgba(0,0,0,0.35)",
        }}
      >
        H
      </span>

      {/* A — layered over the H */}
      <span
        className={`absolute inset-0 flex items-center justify-center font-serif font-bold leading-none`}
        style={{
          fontSize: isSmall ? "48px" : "55px",
          backgroundImage:
            "linear-gradient(145deg, #fff2bd 5%, #e6c47b 30%, #b77d2c 65%, #f8dda0 95%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "0 2px 3px rgba(0,0,0,0.4)",
        }}
      >
        A
      </span>

      {/* Sweeping curved crossbar */}
      <span
        className="absolute left-[2%] top-[51%] z-10 h-[9px] w-[96%] rounded-[100%] border-t-[3px] border-[#f4d58a] shadow-[0_-1px_3px_rgba(0,0,0,0.5)]"
        style={{
          transform: "rotate(-5deg)",
        }}
      />
    </span>
  );
}
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Afamy Serenity Hotel | Bed & Breakfast in Kitale" },
      {
        name: "description",
        content:
          "Discover a peaceful bed and breakfast at Village Inn, Kitale, Trans Nzoia County. Contact Afamy Serenity Hotel directly to enquire.",
      },
      { property: "og:title", content: "Afamy Serenity Hotel | Kitale" },
      {
        property: "og:description",
        content:
          "Experience comfort and serenity at Afamy Serenity Hotel in Kitale. Enquire directly by phone or WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<
    (typeof galleryImages)[number] | null
  >(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Automatically advance the hero slideshow.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  const showPreviousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length,
    );
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      {/* NAVIGATION */}
      <header className="absolute inset-x-0 top-0 z-30 text-[#fffaf0]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-14 lg:py-7">
          <a
            className="flex shrink-0 items-center gap-3"
            href="#home"
            aria-label="Afamy Serenity Hotel home"
          >
            <AfamyMonogram />

            <span className="leading-tight">
              <span className="block font-display text-[22px] font-semibold tracking-[0.03em]">
                AFAMY
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.25em] text-white/75">
                SERENITY HOTEL
              </span>
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 xl:flex"
          >
            <a
              href="#home"
              className="text-[12px] font-medium text-white/90 transition-colors hover:text-[#e6c47b]"
            >
              Home
            </a>

            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-[12px] font-medium text-white/80 transition-colors hover:text-[#e6c47b]"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappLink(bookingMessage)}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-full border border-[#d6ad60]/70 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#d6ad60] hover:text-[#17130d] xl:inline-flex"
          >
            <MessageCircle aria-hidden="true" size={14} />
            Book your stay
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white xl:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mx-4 rounded-2xl border border-[#d6ad60]/30 bg-[#15120d]/95 p-4 text-white shadow-xl backdrop-blur-md xl:hidden"
          >
            <div className="grid gap-1">
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm hover:bg-white/10"
              >
                Home
              </a>

              {navItems.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm hover:bg-white/10"
                >
                  {label}
                </a>
              ))}

              <a
                href={whatsappLink(bookingMessage)}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#d6ad60] px-4 py-3 text-sm font-semibold text-[#17130d]"
              >
                <MessageCircle size={16} />
                Book your stay
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* HERO SLIDESHOW */}
      <section
        id="home"
        className="relative isolate flex min-h-[720px] items-center bg-[#100e0b] text-white sm:min-h-[780px] lg:min-h-[880px]"
      >
        {heroSlides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={1792}
            height={1008}
            fetchPriority={index === 0 ? "high" : "auto"}
            loading={index === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 -z-20 size-full object-cover object-center transition-opacity duration-1000 ${
              activeSlide === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Dark overlays keep hero text readable on every slide */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,oklch(0.10_0.008_70_/_0.90)_0%,oklch(0.12_0.008_70_/_0.72)_48%,oklch(0.12_0.008_70_/_0.20)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,oklch(0.10_0.008_70_/_0.65)_0%,transparent_45%)]" />

        <div className="mx-auto w-full max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 sm:pb-28 lg:px-14 lg:pt-40">
          <div className="max-w-[740px] animate-[rise-in_800ms_ease-out_both]">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.29em] text-[#e6c47b] sm:text-[11px]">
              <span className="h-px w-9 bg-[#e6c47b]" />
              A peaceful stay in Kitale
            </p>

            <h1 className="max-w-[730px] font-display text-[clamp(3.55rem,8vw,7.3rem)] font-medium leading-[0.91] tracking-[-0.035em] text-[#fffaf0]">
              Experience Comfort.{" "}
              <span className="italic text-[#e6c47b]">
                Embrace Serenity.
              </span>
            </h1>

            <p className="mt-7 max-w-[500px] text-[15px] leading-7 text-white/85 sm:text-[16px] sm:leading-8">
              Your peaceful stay in Kitale. Enjoy comfortable accommodation
              and a welcoming bed and breakfast experience.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappLink(bookingMessage)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#d6ad60] px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-[#17130d] transition-transform hover:-translate-y-0.5 hover:bg-[#e6c47b]"
              >
                <MessageCircle size={16} />
                Book your stay
                <ArrowUpRight size={15} />
              </a>

              <a
                href="#accommodation"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/50 px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
              >
                Explore our rooms
                <ArrowDown size={15} />
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] font-medium uppercase tracking-[0.19em] text-white/80 sm:mt-20">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-[#e6c47b]" />
              Village Inn, Kitale
            </span>

            <span className="hidden h-1 w-1 rounded-full bg-[#e6c47b] sm:inline-block" />

            <span className="inline-flex items-center gap-2">
              <Coffee size={14} className="text-[#e6c47b]" />
              Bed & breakfast
            </span>
          </div>
        </div>

        {/* Slideshow controls */}
        <div className="absolute bottom-8 left-5 right-5 z-10 flex items-center justify-between sm:left-8 sm:right-8 lg:left-14 lg:right-14">
          <div className="flex items-center gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.label}
                type="button"
                aria-label={`Show slide ${index + 1}: ${slide.label}`}
                aria-current={activeSlide === index ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-9 bg-[#e6c47b]"
                    : "w-3 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={showPreviousSlide}
              aria-label="Previous hero image"
              className="flex size-10 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-[#d6ad60] hover:text-[#17130d]"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={showNextSlide}
              aria-label="Next hero image"
              className="flex size-10 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-[#d6ad60] hover:text-[#17130d]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* QUICK HIGHLIGHTS */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-border px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-14">
          <div className="flex items-center gap-4 py-5 sm:px-6 sm:py-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <BedDouble size={17} />
            </span>
            <span className="text-sm font-medium text-foreground">
              Comfortable accommodation
            </span>
          </div>

          <div className="flex items-center gap-4 py-5 sm:px-6 sm:py-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Coffee size={17} />
            </span>
            <span className="text-sm font-medium text-foreground">
              A bed & breakfast experience
            </span>
          </div>

          <div className="flex items-center gap-4 py-5 sm:px-6 sm:py-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Heart size={17} />
            </span>
            <span className="text-sm font-medium text-foreground">
              A warm welcome in Kitale
            </span>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36"
      >
        <div className="mx-auto grid max-w-[1220px] items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -left-4 -top-4 h-2/3 w-2/3 rounded-[2rem] border border-accent/60 sm:-left-6 sm:-top-6" />

            <img
              src={aboutImage.url}
              alt="A welcoming, sunlit lounge with natural textures"
              width={1472}
              height={1104}
              loading="lazy"
              className="relative aspect-[4/3] w-full rounded-[1.6rem] object-cover shadow-md"
            />

            <div className="absolute -bottom-5 right-4 max-w-[220px] rounded-2xl border border-[#d6ad60]/30 bg-[#17130d] px-5 py-4 text-[#fffaf0] shadow-lg sm:right-8">
              <span className="block font-display text-xl italic text-[#e6c47b]">
                A place to exhale
              </span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.19em] text-white/70">
                Village Inn · Kitale
              </span>
            </div>
          </div>

          <div className="pt-4 lg:pl-3">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              <span className="h-px w-8 bg-accent" />
              Welcome to Afamy
            </p>

            <h2 className="max-w-[560px] font-display text-5xl font-medium leading-[0.99] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-[4.4rem]">
              A little more <span className="italic text-primary">peace</span>{" "}
              in every stay.
            </h2>

            <p className="mt-7 max-w-[560px] text-[14px] leading-7 text-muted-foreground sm:text-[15px] sm:leading-8">
              Welcome to Afamy Serenity Hotel, your welcoming accommodation
              destination at Village Inn, Kitale. We offer a comfortable and
              relaxing bed and breakfast experience for travellers, business
              visitors, couples, and anyone looking for a peaceful place to
              stay.
            </p>

            <p className="mt-4 max-w-[560px] text-[14px] leading-7 text-muted-foreground sm:text-[15px] sm:leading-8">
              Our focus is on providing a welcoming atmosphere, comfortable
              accommodation, and a pleasant breakfast experience to make every
              stay memorable.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 border-b border-accent pb-2 text-[10px] font-bold uppercase tracking-[0.17em] text-primary"
            >
              Come stay with us
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>

      {/* ACCOMMODATION */}
      <section
        id="accommodation"
        className="scroll-mt-20 bg-secondary/60 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32"
      >
        <div className="mx-auto max-w-[1220px]">
          <div className="mb-11 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                <span className="h-px w-8 bg-accent" />
                Your place to unwind
              </p>

              <h2 className="font-display text-5xl font-medium tracking-[-0.025em] text-foreground sm:text-6xl">
                A room to <span className="italic text-primary">call yours.</span>
              </h2>
            </div>

            <p className="max-w-[340px] text-[13px] leading-6 text-muted-foreground">
              Find your own kind of comfort. Ask us about availability and the
              details of each room.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {rooms.map((room, index) => (
              <article
                key={room.name}
                className="group overflow-hidden rounded-[1.25rem] border border-border bg-card shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={room.image}
                    alt={`${room.name} at Afamy Serenity Hotel`}
                    width={1472}
                    height={1104}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-[#d6ad60]/60 bg-[#17130d]/90 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-[#e6c47b]">
                    {String(index + 1).padStart(2, "0")} / Room
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-3xl font-semibold text-foreground">
                    {room.name}
                  </h3>

                  <p className="mt-2 min-h-11 text-[12px] leading-5 text-muted-foreground">
                    {room.detail} Room details and availability can be
                    confirmed directly.
                  </p>

                  <a
                    href={whatsappLink(
                      `Hello Afamy Serenity Hotel. I would like to enquire about the ${room.name}. Kindly share availability, rates, and booking requirements.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-between rounded-full border border-border px-5 py-3.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Enquire about this room
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 text-center text-[10px] text-muted-foreground">
            Illustrative imagery. Please contact the hotel to confirm current
            room details, rates and availability.
          </p>
        </div>
      </section>

      {/* BREAKFAST */}
      <section
        id="breakfast"
        className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36"
      >
        <div className="mx-auto grid max-w-[1220px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative overflow-hidden rounded-[1.5rem]">
            <img
              src={breakfastImage.url}
              alt="Illustrative morning breakfast table with tea and fresh dishes"
              width={1472}
              height={1104}
              loading="lazy"
              className="aspect-[5/4] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

            <span className="absolute bottom-5 left-5 rounded-full border border-white/45 bg-black/50 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              A morning at Afamy · Illustrative
            </span>
          </div>

          <div className="lg:pl-6">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              <span className="h-px w-8 bg-accent" />
              Bed & breakfast
            </p>

            <h2 className="max-w-[550px] font-display text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4.5rem]">
              Wake up to a{" "}
              <span className="italic text-primary">beautiful</span> morning.
            </h2>

            <p className="mt-6 max-w-[500px] text-[14px] leading-7 text-muted-foreground sm:text-[15px] sm:leading-8">
              Start your day with a refreshing breakfast experience at Afamy
              Serenity Hotel. Enjoy a comfortable overnight stay complemented
              by a welcoming morning dining experience.
            </p>

            <p className="mt-4 max-w-[500px] text-[11px] leading-6 text-muted-foreground">
              The photograph is illustrative. Please contact the hotel to
              confirm current breakfast arrangements.
            </p>

            <a
              href={whatsappLink(
                "Hello Afamy Serenity Hotel. I would like to enquire about the bed and breakfast experience and the current breakfast arrangements.",
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Ask us about breakfast
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* HOTEL FEATURES */}
      <section className="bg-[#17130d] px-5 py-16 text-[#fffaf0] sm:px-8 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-[1220px]">
          <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e6c47b]">
            <span className="h-px w-8 bg-[#e6c47b]" />
            The Afamy welcome
          </p>

          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-[700px] font-display text-5xl font-medium leading-tight tracking-[-0.02em] text-white sm:text-6xl">
              The little things that make a stay{" "}
              <span className="italic text-[#e6c47b]">feel right.</span>
            </h2>

            <p className="max-w-[290px] text-[12px] leading-6 text-white/75">
              A thoughtful, welcoming place to rest in the heart of Kitale.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: BedDouble,
                title: "Comfortable stays",
                text: "A restful place to settle in.",
              },
              {
                icon: Coffee,
                title: "Bed & breakfast",
                text: "A welcoming morning experience.",
              },
              {
                icon: Heart,
                title: "Warm hospitality",
                text: "A friendly welcome from arrival.",
              },
              {
                icon: Compass,
                title: "Kitale location",
                text: "Find us at Village Inn.",
              },
              {
                icon: MessageCircle,
                title: "Direct reservations",
                text: "Speak with us by phone or WhatsApp.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="border-t border-white/20 pt-5"
              >
                <Icon
                  size={20}
                  className="text-[#e6c47b]"
                  strokeWidth={1.5}
                />

                <h3 className="mt-4 font-display text-[22px] font-semibold text-white">
                  {title}
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-white/75">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32"
      >
        <div className="mx-auto max-w-[1220px]">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
                <span className="h-px w-8 bg-accent" />
                A glimpse of serenity
              </p>

              <h2 className="font-display text-5xl font-medium tracking-[-0.025em] text-foreground sm:text-6xl">
                A place to <span className="italic text-primary">slow down.</span>
              </h2>
            </div>

            <p className="max-w-[290px] text-[11px] leading-6 text-muted-foreground">
              A little inspiration for your next Kitale stay. All images are
              illustrative placeholders.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <button
                key={image.label}
                type="button"
                onClick={() => setSelectedImage(image)}
                aria-label={`View larger image: ${image.label}`}
                className={`group relative overflow-hidden rounded-2xl text-left ${
                  index === 0 || index === 3
                    ? "aspect-[4/5]"
                    : "aspect-[4/3]"
                } ${index === 0 ? "row-span-2" : ""} ${
                  index === 3 ? "lg:col-start-4 lg:row-start-1" : ""
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={1472}
                  height={1104}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-75 transition-opacity group-hover:opacity-100" />

                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
                  <span className="font-display text-xl sm:text-2xl">
                    {image.label}
                  </span>

                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/70">
                    <ArrowUpRight size={14} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section
        id="location"
        className="scroll-mt-20 bg-secondary/55 px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1220px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
              <span className="h-px w-8 bg-accent" />
              Find your way
            </p>

            <h2 className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.025em] text-foreground sm:text-6xl">
              A warm welcome in{" "}
              <span className="italic text-primary">Kitale.</span>
            </h2>

            <p className="mt-6 max-w-[400px] text-[13px] leading-7 text-muted-foreground">
              Find Afamy Serenity Hotel at Village Inn, Kitale, Trans Nzoia
              County, Kenya. Use the map to search for the hotel and get
              directions.
            </p>

            <div className="mt-6 flex items-start gap-3 text-sm">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-primary">
                <MapPin size={16} />
              </span>

              <span className="leading-6 text-foreground">
                <span className="font-semibold">Afamy Serenity Hotel</span>
                <br />
                <span className="text-muted-foreground">
                  Village Inn, Kitale, Trans Nzoia County, Kenya
                </span>
              </span>
            </div>

            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Get directions
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm">
            <iframe
              src={mapsEmbedUrl}
              title="Google Maps search for Afamy Serenity Hotel at Village Inn, Kitale"
              width="100%"
              height="430"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block min-h-[340px] border-0 sm:min-h-[430px]"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32"
      >
        <div className="relative mx-auto max-w-[1220px] overflow-hidden rounded-[1.75rem] border border-[#d6ad60]/30 bg-[#17130d] px-6 py-12 text-[#fffaf0] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute -right-20 -top-40 size-[410px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-28 size-[300px] rounded-full border border-[#d6ad60]/25" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e6c47b]">
                <span className="h-px w-8 bg-[#e6c47b]" />
                Your next stay starts here
              </p>

              <h2 className="max-w-[700px] font-display text-5xl font-medium leading-[0.99] tracking-[-0.025em] text-white sm:text-6xl lg:text-[4.5rem]">
                We’d love to welcome{" "}
                <span className="italic text-[#e6c47b]">you.</span>
              </h2>

              <p className="mt-5 max-w-[500px] text-[13px] leading-7 text-white/80">
                Get in touch directly for room availability, rates, and
                booking requirements.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={whatsappLink(bookingMessage)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#d6ad60] px-7 text-[10px] font-bold uppercase tracking-[0.14em] text-[#17130d] transition-transform hover:-translate-y-0.5 hover:bg-[#e6c47b]"
              >
                <MessageCircle size={16} />
                WhatsApp us
                <ArrowUpRight size={15} />
              </a>

              <a
                href={hotelPhone}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/45 px-7 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
              >
                <Phone size={15} />
                Call now
              </a>
            </div>
          </div>

          <div className="relative mt-11 grid gap-4 border-t border-white/20 pt-6 sm:grid-cols-2 lg:max-w-[650px]">
            <a
              href={hotelPhone}
              className="flex items-center gap-3 text-sm text-white/85 transition-colors hover:text-[#e6c47b]"
            >
              <Phone size={15} className="text-[#e6c47b]" />
              +254 722 444 247
            </a>

            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-white/85 transition-colors hover:text-[#e6c47b]"
            >
              <MapPin size={15} className="text-[#e6c47b]" />
              Village Inn, Kitale, Kenya
            </a>
          </div>
        </div>
      </section>

      {/* BLACK AND GOLD FOOTER */}
      <footer className="border-t border-[#d6ad60]/30 bg-[#100e0b] px-5 pb-7 pt-12 text-[#fffaf0] sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1220px]">
          <div className="grid gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-3"
                aria-label="Afamy Serenity Hotel home"
              >
                <AfamyMonogram size="small" />

                <span>
                  <span className="block font-display text-[21px] font-semibold tracking-[0.03em] text-white">
                    AFAMY SERENITY HOTEL
                  </span>
                  <span className="block text-[8px] font-semibold uppercase tracking-[0.22em] text-white/65">
                    Comfort, Hospitality & Serenity.
                  </span>
                </span>
              </a>

              <p className="mt-5 max-w-[350px] text-[12px] leading-6 text-white/75">
                A welcoming bed and breakfast for peaceful stays at Village
                Inn, Kitale.
              </p>
            </div>

            <div>
              <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#e6c47b]">
                Explore
              </h2>

              <nav
                aria-label="Footer navigation"
                className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3"
              >
                {navItems.map(([label, id]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="text-[11px] text-white/75 transition-colors hover:text-[#e6c47b]"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#e6c47b]">
                Get in touch
              </h2>

              <div className="mt-4 grid gap-3">
                <a
                  href={hotelPhone}
                  className="flex items-center gap-2 text-[11px] text-white/75 hover:text-[#e6c47b]"
                >
                  <Phone size={14} />
                  +254 722 444 247
                </a>

                <a
                  href={whatsappLink(bookingMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-[11px] text-white/75 hover:text-[#e6c47b]"
                >
                  <MessageCircle size={14} />
                  WhatsApp us
                </a>

                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-[11px] text-white/75 hover:text-[#e6c47b]"
                >
                  <MapPin size={14} />
                  Get directions
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-5 text-[9px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} Afamy Serenity Hotel. All rights
              reserved.
            </span>
            <span>Comfort, Hospitality & Serenity.</span>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={whatsappLink(bookingMessage)}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Afamy Serenity Hotel to book your stay"
        className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105 sm:bottom-7 sm:right-7"
      >
        <MessageCircle size={22} />
      </a>

      {/* GALLERY IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-5 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setSelectedImage(null);
          }}
        >
          <button
            type="button"
            aria-label="Close gallery image"
            className="absolute right-5 top-5 flex size-12 items-center justify-center rounded-full border border-white/40 text-white hover:bg-white/10"
            onClick={() => setSelectedImage(null)}
          >
            <X size={22} />
          </button>

          <figure
            className="max-h-[88vh] max-w-[min(100%,1000px)]"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[80vh] w-auto max-w-full rounded-xl object-contain"
            />

            <figcaption className="mt-3 text-center font-display text-2xl text-white">
              {selectedImage.label}{" "}
              <span className="font-sans text-xs text-white/65">
                · Illustrative
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </main>
  );
}
