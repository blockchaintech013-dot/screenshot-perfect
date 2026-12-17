import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Coffee,
  Compass,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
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
  { src: aboutImage.url, alt: "Warm and peaceful hotel interior", label: "A quiet corner" },
  { src: breakfastImage.url, alt: "Illustrative breakfast table arrangement", label: "Morning moments" },
  { src: doubleRoomImage.url, alt: "Illustrative guest bedroom with soft green accents", label: "Room to unwind" },
  { src: surroundingsImage.url, alt: "Illustrative peaceful guesthouse surroundings", label: "A welcoming arrival" },
  { src: twinRoomImage.url, alt: "Illustrative twin guest bedroom", label: "Thoughtful details" },
] as const;

function whatsappLink(message: string) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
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
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[number] | null>(null);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-30 text-primary-foreground">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-14 lg:py-7">
          <a className="flex shrink-0 items-center gap-3" href="#home" aria-label="Afamy Serenity Hotel home">
            <span className="flex size-11 items-center justify-center rounded-full border border-accent/65 text-accent">
              <Sparkles aria-hidden="true" size={19} strokeWidth={1.4} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[22px] font-semibold tracking-[0.03em]">AFAMY</span>
              <span className="block text-[9px] font-semibold tracking-[0.25em] text-primary-foreground/75">
                SERENITY HOTEL
              </span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
            <a href="#home" className="text-[12px] font-medium text-primary-foreground/90 transition-colors hover:text-accent">Home</a>
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="text-[12px] font-medium text-primary-foreground/80 transition-colors hover:text-accent">
                {label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappLink(bookingMessage)}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-full border border-accent/70 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-primary-foreground transition-colors hover:bg-accent hover:text-primary xl:inline-flex"
          >
            <MessageCircle aria-hidden="true" size={14} />
            Book your stay
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-primary-foreground/30 xl:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile navigation" className="mx-4 rounded-2xl border border-primary-foreground/10 bg-primary/95 p-4 shadow-xl backdrop-blur-md xl:hidden">
            <div className="grid gap-1">
              <a href="#home" onClick={() => setMenuOpen(false)} className="rounded-lg px-4 py-3 text-sm hover:bg-primary-foreground/10">Home</a>
              {navItems.map(([label, id]) => (
                <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="rounded-lg px-4 py-3 text-sm hover:bg-primary-foreground/10">
                  {label}
                </a>
              ))}
              <a href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-primary">
                <MessageCircle size={16} /> Book your stay
              </a>
            </div>
          </nav>
        )}
      </header>

      <section id="home" className="relative isolate flex min-h-[720px] items-center bg-primary text-primary-foreground sm:min-h-[780px] lg:min-h-[880px]">
        <img
          src={heroImage.url}
          alt="A calm, light-filled bedroom with fresh linen and green accents"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,oklch(0.13_0.035_158_/_0.84)_0%,oklch(0.18_0.04_158_/_0.65)_43%,oklch(0.18_0.04_158_/_0.13)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,oklch(0.13_0.035_158_/_0.45)_0%,transparent_35%)]" />

        <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-32 sm:px-8 sm:pb-24 lg:px-14 lg:pt-40">
          <div className="max-w-[740px] animate-[rise-in_800ms_ease-out_both]">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.29em] text-accent sm:text-[11px]">
              <span className="h-px w-9 bg-accent" /> A peaceful stay in Kitale
            </p>
            <h1 className="max-w-[730px] font-display text-[clamp(3.55rem,8vw,7.3rem)] font-medium leading-[0.91] tracking-[-0.035em] text-primary-foreground">
              Experience Comfort. <span className="italic text-accent">Embrace Serenity.</span>
            </h1>
            <p className="mt-7 max-w-[500px] text-[15px] leading-7 text-primary-foreground/80 sm:text-[16px] sm:leading-8">
              Your peaceful stay in Kitale. Enjoy comfortable accommodation and a welcoming bed and breakfast experience.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-accent px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-primary transition-transform hover:-translate-y-0.5">
                <MessageCircle size={16} /> Book your stay <ArrowUpRight size={15} />
              </a>
              <a href="#accommodation" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-primary-foreground/40 px-7 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-primary-foreground/10">
                Explore our rooms <ArrowDown size={15} />
              </a>
            </div>
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] font-medium uppercase tracking-[0.19em] text-primary-foreground/70 sm:mt-20">
            <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-accent" /> Village Inn, Kitale</span>
            <span className="hidden h-1 w-1 rounded-full bg-accent sm:inline-block" />
            <span className="inline-flex items-center gap-2"><Coffee size={14} className="text-accent" /> Bed & breakfast</span>
          </div>
        </div>
        <a href="#about" aria-label="Scroll to learn about the hotel" className="absolute bottom-8 right-7 hidden items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.23em] text-primary-foreground/65 sm:flex lg:right-14">
          Discover more <span className="flex size-10 items-center justify-center rounded-full border border-primary-foreground/40"><ArrowDownRight size={16} /></span>
        </a>
      </section>

      <div className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-border px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-14">
          <div className="flex items-center gap-4 py-5 sm:px-6 sm:py-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><BedDouble size={17} /></span>
            <span className="text-sm font-medium">Comfortable accommodation</span>
          </div>
          <div className="flex items-center gap-4 py-5 sm:px-6 sm:py-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Coffee size={17} /></span>
            <span className="text-sm font-medium">A bed & breakfast experience</span>
          </div>
          <div className="flex items-center gap-4 py-5 sm:px-6 sm:py-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Heart size={17} /></span>
            <span className="text-sm font-medium">A warm welcome in Kitale</span>
          </div>
        </div>
      </div>

      <section id="about" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
        <div className="mx-auto grid max-w-[1220px] items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute -left-4 -top-4 h-2/3 w-2/3 rounded-[2rem] border border-accent/60 sm:-left-6 sm:-top-6" />
            <img src={aboutImage.url} alt="A welcoming, sunlit lounge with natural textures" width={1472} height={1104} loading="lazy" className="relative aspect-[4/3] w-full rounded-[1.6rem] object-cover shadow-md" />
            <div className="absolute -bottom-5 right-4 max-w-[220px] rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-lg sm:right-8">
              <span className="block font-display text-xl italic text-accent">A place to exhale</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.19em] text-primary-foreground/70">Village Inn · Kitale</span>
            </div>
          </div>
          <div className="pt-4 lg:pl-3">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary"><span className="h-px w-8 bg-accent" /> Welcome to Afamy</p>
            <h2 className="max-w-[560px] font-display text-5xl font-medium leading-[0.99] tracking-[-0.025em] sm:text-6xl lg:text-[4.4rem]">A little more <span className="italic text-primary">peace</span> in every stay.</h2>
            <p className="mt-7 max-w-[560px] text-[14px] leading-7 text-muted-foreground sm:text-[15px] sm:leading-8">
              Welcome to Afamy Serenity Hotel, your welcoming accommodation destination at Village Inn, Kitale. We offer a comfortable and relaxing bed and breakfast experience for travellers, business visitors, couples, and anyone looking for a peaceful place to stay.
            </p>
            <p className="mt-4 max-w-[560px] text-[14px] leading-7 text-muted-foreground sm:text-[15px] sm:leading-8">
              Our focus is on providing a welcoming atmosphere, comfortable accommodation, and a pleasant breakfast experience to make every stay memorable.
            </p>
            <a href="#contact" className="group mt-8 inline-flex items-center gap-3 border-b border-accent pb-2 text-[10px] font-bold uppercase tracking-[0.17em] text-primary">
              Come stay with us <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <section id="accommodation" className="scroll-mt-20 bg-secondary/60 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1220px]">
          <div className="mb-11 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary"><span className="h-px w-8 bg-accent" /> Your place to unwind</p>
              <h2 className="font-display text-5xl font-medium tracking-[-0.025em] sm:text-6xl">A room to <span className="italic text-primary">call yours.</span></h2>
            </div>
            <p className="max-w-[340px] text-[13px] leading-6 text-muted-foreground">Find your own kind of comfort. Ask us about availability and the details of each room.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {rooms.map((room, index) => (
              <article key={room.name} className="group overflow-hidden rounded-[1.25rem] bg-card shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="relative overflow-hidden">
                  <img src={room.image} alt={`Illustrative ${room.name.toLowerCase()} at Afamy Serenity Hotel`} width={1472} height={1104} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 rounded-full border border-primary-foreground/50 bg-background/90 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-primary">{String(index + 1).padStart(2, "0")} / Room</span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-3xl font-semibold">{room.name}</h3>
                  <p className="mt-2 min-h-11 text-[12px] leading-5 text-muted-foreground">{room.detail} Room details and availability can be confirmed directly.</p>
                  <a href={whatsappLink(`Hello Afamy Serenity Hotel. I would like to enquire about the ${room.name}. Kindly share availability, rates, and booking requirements.`)} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-full items-center justify-between rounded-full border border-border px-5 py-3.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
                    Enquire about this room <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-center text-[10px] text-muted-foreground">Illustrative imagery. Please contact the hotel to confirm current room details, rates and availability.</p>
        </div>
      </section>

      <section id="breakfast" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36">
        <div className="mx-auto grid max-w-[1220px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative overflow-hidden rounded-[1.5rem]">
            <img src={breakfastImage.url} alt="Illustrative morning breakfast table with tea and fresh dishes" width={1472} height={1104} loading="lazy" className="aspect-[5/4] w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-primary/50 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 rounded-full border border-primary-foreground/45 bg-primary/45 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-primary-foreground backdrop-blur-sm">A morning at Afamy · Illustrative</span>
          </div>
          <div className="lg:pl-6">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary"><span className="h-px w-8 bg-accent" /> Bed & breakfast</p>
            <h2 className="max-w-[550px] font-display text-5xl font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]">Wake up to a <span className="italic text-primary">beautiful</span> morning.</h2>
            <p className="mt-6 max-w-[500px] text-[14px] leading-7 text-muted-foreground sm:text-[15px] sm:leading-8">Start your day with a refreshing breakfast experience at Afamy Serenity Hotel. Enjoy a comfortable overnight stay complemented by a welcoming morning dining experience.</p>
            <p className="mt-4 max-w-[500px] text-[11px] leading-6 text-muted-foreground">The photograph is illustrative. Please contact the hotel to confirm current breakfast arrangements.</p>
            <a href={whatsappLink("Hello Afamy Serenity Hotel. I would like to enquire about the bed and breakfast experience and the current breakfast arrangements.")} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-transform hover:-translate-y-0.5">
              Ask us about breakfast <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-primary px-5 py-16 text-primary-foreground sm:px-8 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-[1220px]">
          <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent"><span className="h-px w-8 bg-accent" /> The Afamy welcome</p>
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-[700px] font-display text-5xl font-medium leading-tight tracking-[-0.02em] sm:text-6xl">The little things that make a stay <span className="italic text-accent">feel right.</span></h2>
            <p className="max-w-[290px] text-[12px] leading-6 text-primary-foreground/70">A thoughtful, welcoming place to rest in the heart of Kitale.</p>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: BedDouble, title: "Comfortable stays", text: "A restful place to settle in." },
              { icon: Coffee, title: "Bed & breakfast", text: "A welcoming morning experience." },
              { icon: Heart, title: "Warm hospitality", text: "A friendly welcome from arrival." },
              { icon: Compass, title: "Kitale location", text: "Find us at Village Inn." },
              { icon: MessageCircle, title: "Direct reservations", text: "Speak with us by phone or WhatsApp." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="border-t border-primary-foreground/20 pt-5">
                <Icon size={20} className="text-accent" strokeWidth={1.5} />
                <h3 className="mt-4 font-display text-[22px] font-semibold">{title}</h3>
                <p className="mt-2 text-[11px] leading-5 text-primary-foreground/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1220px]">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary"><span className="h-px w-8 bg-accent" /> A glimpse of serenity</p>
              <h2 className="font-display text-5xl font-medium tracking-[-0.025em] sm:text-6xl">A place to <span className="italic text-primary">slow down.</span></h2>
            </div>
            <p className="max-w-[290px] text-[11px] leading-6 text-muted-foreground">A little inspiration for your next Kitale stay. All images are illustrative placeholders.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <button
                key={image.label}
                type="button"
                onClick={() => setSelectedImage(image)}
                aria-label={`View larger image: ${image.label}`}
                className={`group relative overflow-hidden rounded-2xl text-left ${index === 0 || index === 3 ? "aspect-[4/5]" : "aspect-[4/3]"} ${index === 0 ? "row-span-2" : ""} ${index === 3 ? "lg:col-start-4 lg:row-start-1" : ""}`}
              >
                <img src={image.src} alt={image.alt} width={1472} height={1104} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-linear-to-t from-primary/70 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-primary-foreground">
                  <span className="font-display text-xl sm:text-2xl">{image.label}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary-foreground/60"><ArrowUpRight size={14} /></span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="scroll-mt-20 bg-secondary/55 px-5 py-20 sm:px-8 sm:py-24 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1220px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-primary"><span className="h-px w-8 bg-accent" /> Find your way</p>
            <h2 className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.025em] sm:text-6xl">A warm welcome in <span className="italic text-primary">Kitale.</span></h2>
            <p className="mt-6 max-w-[400px] text-[13px] leading-7 text-muted-foreground">Find Afamy Serenity Hotel at Village Inn, Kitale, Trans Nzoia County, Kenya. Use the map to search for the hotel and get directions.</p>
            <div className="mt-6 flex items-start gap-3 text-sm">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-background text-primary"><MapPin size={16} /></span>
              <span className="leading-6"><span className="font-semibold">Afamy Serenity Hotel</span><br /><span className="text-muted-foreground">Village Inn, Kitale, Trans Nzoia County, Kenya</span></span>
            </div>
            <a href={mapsSearchUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-transform hover:-translate-y-0.5">
              Get directions <ArrowUpRight size={15} />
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

      <section id="contact" className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-32">
        <div className="relative mx-auto max-w-[1220px] overflow-hidden rounded-[1.75rem] bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute -right-20 -top-40 size-[410px] rounded-full border border-primary-foreground/10" />
          <div className="pointer-events-none absolute -right-8 -top-28 size-[300px] rounded-full border border-accent/25" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent"><span className="h-px w-8 bg-accent" /> Your next stay starts here</p>
              <h2 className="max-w-[700px] font-display text-5xl font-medium leading-[0.99] tracking-[-0.025em] sm:text-6xl lg:text-[4.5rem]">We’d love to welcome <span className="italic text-accent">you.</span></h2>
              <p className="mt-5 max-w-[500px] text-[13px] leading-7 text-primary-foreground/75">Get in touch directly for room availability, rates, and booking requirements.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-accent px-7 text-[10px] font-bold uppercase tracking-[0.14em] text-primary transition-transform hover:-translate-y-0.5"><MessageCircle size={16} /> WhatsApp us <ArrowUpRight size={15} /></a>
              <a href={hotelPhone} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-primary-foreground/45 px-7 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-primary-foreground/10"><Phone size={15} /> Call now</a>
            </div>
          </div>
          <div className="relative mt-11 grid gap-4 border-t border-primary-foreground/20 pt-6 sm:grid-cols-2 lg:max-w-[650px]">
            <a href={hotelPhone} className="flex items-center gap-3 text-sm text-primary-foreground/80 transition-colors hover:text-accent"><Phone size={15} className="text-accent" /> +254 722 444 247</a>
            <a href={mapsSearchUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-primary-foreground/80 transition-colors hover:text-accent"><MapPin size={15} className="text-accent" /> Village Inn, Kitale, Kenya</a>
          </div>
        </div>
      </section>

      <footer className="bg-[#18372b] px-5 pb-7 pt-12 text-primary-foreground sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1220px]">
          <div className="grid gap-10 border-b border-primary-foreground/15 pb-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div>
              <a href="#home" className="inline-flex items-center gap-3" aria-label="Afamy Serenity Hotel home">
                <span className="flex size-10 items-center justify-center rounded-full border border-accent/60 text-accent"><Sparkles size={17} strokeWidth={1.4} /></span>
                <span><span className="block font-display text-[21px] font-semibold tracking-[0.03em]">AFAMY SERENITY HOTEL</span><span className="block text-[8px] font-semibold uppercase tracking-[0.22em] text-primary-foreground/55">Comfort, Hospitality & Serenity.</span></span>
              </a>
              <p className="mt-5 max-w-[350px] text-[12px] leading-6 text-primary-foreground/65">A welcoming bed and breakfast for peaceful stays at Village Inn, Kitale.</p>
            </div>
            <div>
              <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">Explore</h2>
              <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
                {navItems.map(([label, id]) => <a key={id} href={`#${id}`} className="text-[11px] text-primary-foreground/70 transition-colors hover:text-accent">{label}</a>)}
              </nav>
            </div>
            <div>
              <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">Get in touch</h2>
              <div className="mt-4 grid gap-3">
                <a href={hotelPhone} className="flex items-center gap-2 text-[11px] text-primary-foreground/75 hover:text-accent"><Phone size={14} /> +254 722 444 247</a>
                <a href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[11px] text-primary-foreground/75 hover:text-accent"><MessageCircle size={14} /> WhatsApp us</a>
                <a href={mapsSearchUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[11px] text-primary-foreground/75 hover:text-accent"><MapPin size={14} /> Get directions</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-5 text-[9px] text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Afamy Serenity Hotel. All rights reserved.</span>
            <span>Comfort, Hospitality & Serenity.</span>
          </div>
        </div>
      </footer>

      <a href={whatsappLink(bookingMessage)} target="_blank" rel="noreferrer" aria-label="WhatsApp Afamy Serenity Hotel to book your stay" className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105 sm:bottom-7 sm:right-7">
        <MessageCircle size={22} />
      </a>

      {selectedImage && (
        <div role="dialog" aria-modal="true" aria-label={selectedImage.label} className="fixed inset-0 z-50 flex items-center justify-center bg-primary/90 p-5 backdrop-blur-sm" onClick={() => setSelectedImage(null)} onKeyDown={(event) => { if (event.key === "Escape") setSelectedImage(null); }}>
          <button type="button" aria-label="Close gallery image" className="absolute right-5 top-5 flex size-12 items-center justify-center rounded-full border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10" onClick={() => setSelectedImage(null)}><X size={22} /></button>
          <figure className="max-h-[88vh] max-w-[min(100%,1000px)]" onClick={(event) => event.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.alt} className="max-h-[80vh] w-auto max-w-full rounded-xl object-contain" />
            <figcaption className="mt-3 text-center font-display text-2xl text-primary-foreground">{selectedImage.label} <span className="font-sans text-xs text-primary-foreground/65">· Illustrative</span></figcaption>
          </figure>
        </div>
      )}
    </main>
  );
}