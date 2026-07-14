import Image from "next/image";
import {
  Crown,
  Diamond,
  GlassWater,
  MapPin,
  MessageCircle,
  Moon,
  Music2,
  ShieldCheck,
  Sparkles,
  Timer
} from "lucide-react";

const WHATSAPP_NUMBER = "WHATSAPP_NUMBER_HERE";
const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}`;
const mapsHref = "https://maps.app.goo.gl/eMCP7mmK4ATxZX6m6";
const logoSrc = "/images/blue-night-club-logo.png";
const visualImages = {
  atmosphere: "/images/atmosphere-nightclub-v2.png",
  vipTable: "/images/vip-table-experience.png",
  service: "/images/premium-service.png",
  stage: "/images/stage-atmosphere.png",
  exterior: "/images/club-exterior.png",
  lounge: "/images/private-lounge.png"
} as const;
const openingHours = {
  tr: "Her Gece: 20:30 – 00:30",
  en: "Every Night: 20:30 – 00:30"
} as const;

type Language = "tr" | "en";

const content = {
  tr: {
    reserve: "WhatsApp ile Rezervasyon",
    mapHero: "Konumu Gör",
    mapLocation: "Haritada Göster",
    bubble: "WhatsApp Rezervasyon",
    nav: ["Deneyim", "Galeri", "Konum", "İletişim"],
    heroKicker: "LÜKS VIP GECE HAYATI",
    brand: "Blue Night Club",
    tagline: "Gecenin Ayrıcalıklı Hali",
    heroText:
      "Alayköy’de seçkin misafirler için tasarlanmış özel bir VIP gece deneyimi.",
    reservationFocus: "Rezervasyon Odağı",
    vipByWhatsapp: "WhatsApp ile VIP Rezervasyon",
    reservationFocusText:
      "Premium masa detayları, misafir sayısı ve geliş tercihleri doğrudan WhatsApp üzerinden zarif ve hızlı şekilde netleştirilir.",
    feelTitle: "Geceyi Hisset",
    feelText:
      "Loş ışıklar, seçkin ritim ve mavi neon atmosferiyle gecenin enerjisini hissedin.",
    vipKicker: "VIP Gece Deneyimi",
    vipTitle: "Sıradanın Ötesinde Bir Gece",
    vipText:
      "Zarif iç tasarım, premium masa servisi, özel atmosfer ve seçkin sahne performansları ile sıradanın ötesinde bir gece deneyimi.",
    visualCards: [
      [
        "VIP Masa Deneyimi",
        "Seçkin misafirler için ayrılmış masalarda konforlu, özenli ve dengeli bir gece akışı."
      ],
      [
        "Premium Servis",
        "Rezervasyon detayları WhatsApp üzerinden netleştirilen rafine servis deneyimi."
      ],
      [
        "Müzik ve Sahne Atmosferi",
        "Mavi ışıklar, sahne enerjisi ve gece ritmi zarif bir atmosferde bir araya gelir."
      ]
    ],
    features: [
      ["Özel VIP Masalar", "Seçkin misafirler için ayrılmış konforlu masa alanları."],
      ["Premium Servis", "Geceye eşlik eden özenli ve kaliteli servis deneyimi."],
      ["Seçkin Sahne Performansları", "Atmosferi yükselten zarif sahne enerjisi."],
      ["Gizli ve Konforlu Atmosfer", "Daha sakin, seçkin ve özel bir gece akışı."]
    ],
    privateKicker: "Sakin ve seçkin",
    privateTitle: "Özel VIP Alanlar",
    privateText:
      "Seçkin misafirler için rezervasyonla havuz erişimli özel alanlar sunulmaktadır.",
    privateMood:
      "Sessizce rezerve edilir. Özenle ağırlanır. Mahremiyet ve atmosferi birlikte arayan misafirler için tasarlanır.",
    galleryKicker: "Atmosfer",
    galleryTitle: "Mavi ışıkta özel bir gece.",
    galleryText:
      "Karanlık iç mekân, neon mavi ışık, premium servis ve seçkin VIP ruhunu yansıtan atmosfer kartları.",
    gallery: [
      "Neon mavi lüks lounge",
      "VIP masalar",
      "Sahne ışıkları",
      "Premium servis",
      "Karanlık zarif iç mekân",
      "Özel lounge atmosferi"
    ],
    tableKicker: "VIP Masa Seçenekleri",
    tableTitle: "Geceniz için doğru alanı seçin.",
    tableOptions: [
      [
        "Standart VIP Masa",
        "Rahat masa düzeni, seçkin atmosfer ve WhatsApp üzerinden kolay rezervasyon."
      ],
      [
        "Premium VIP Masa",
        "Daha merkezi konum, daha rafine servis akışı ve özel gece planlaması."
      ],
      [
        "Özel Grup Rezervasyonu",
        "Arkadaş grupları ve özel kutlamalar için daha geniş, dengeli alan seçenekleri."
      ]
    ],
    detailsWhatsapp: "Detaylar için WhatsApp",
    ctaKicker: "Rezervasyon",
    ctaTitle: "VIP Gecenizi Rezerve Edin",
    ctaText:
      "VIP rezervasyon ve detaylı bilgi için WhatsApp üzerinden bize ulaşabilirsiniz.",
    locationTitle: "Konum",
    locationText: "664G+JXW, Alayköy 99200",
    locationSubtext:
      "Blue Night Club’a kolay ulaşmak için harita butonunu kullanabilirsiniz.",
    hoursTitle: "Çalışma Saatleri",
    hoursText: openingHours.tr,
    footerRules: [
      "18 yaş üzeri misafirlere yöneliktir.",
      "Rezervasyon tavsiye edilir.",
      "Giriş, mekân kuralları çerçevesinde değerlendirilir."
    ],
    footerDescription:
      "Alayköy’de premium VIP rezervasyon odaklı, mavi ışıklı ve seçkin gece deneyimi.",
    instagram: "Instagram"
  },
  en: {
    reserve: "Reserve on WhatsApp",
    mapHero: "View Location",
    mapLocation: "View on Google Maps",
    bubble: "WhatsApp Reservation",
    nav: ["Experience", "Gallery", "Location", "Contact"],
    heroKicker: "Luxury VIP Nightlife",
    brand: "Blue Night Club",
    tagline: "Experience the Night",
    heroText: "A premium VIP nightlife experience in Alayköy, North Cyprus.",
    reservationFocus: "Reservation Focus",
    vipByWhatsapp: "VIP by WhatsApp",
    reservationFocusText:
      "Premium table details, guest count and arrival preferences are confirmed directly through WhatsApp for a discreet, smooth night.",
    feelTitle: "Feel the Night",
    feelText:
      "Dim light, refined rhythm and blue neon atmosphere shape the energy of the night.",
    vipKicker: "VIP Night Experience",
    vipTitle: "A Night Beyond Ordinary",
    vipText:
      "Elegant interiors, premium table service, intimate ambiance and exclusive stage performances come together for a refined nightlife experience.",
    visualCards: [
      [
        "VIP Table Experience",
        "A comfortable, attentive and well-paced night around reserved tables for selected guests."
      ],
      [
        "Premium Service",
        "A refined service experience with reservation details confirmed directly through WhatsApp."
      ],
      [
        "Music & Stage Atmosphere",
        "Blue lighting, stage energy and nightlife rhythm come together in a refined atmosphere."
      ]
    ],
    features: [
      ["Private VIP Tables", "Comfortable reserved table areas for selected guests."],
      ["Premium Service", "Attentive, high-quality service throughout the night."],
      ["Exclusive Stage Performances", "Refined stage energy that elevates the atmosphere."],
      ["Discreet & Comfortable Atmosphere", "A quieter, more exclusive flow for the night."]
    ],
    privateKicker: "Quietly exclusive",
    privateTitle: "Private VIP Areas",
    privateText:
      "Exclusive private areas with pool access are available upon reservation for selected guests.",
    privateMood:
      "Reserved quietly. Hosted carefully. Designed for guests who prefer privacy with atmosphere.",
    galleryKicker: "Atmosphere",
    galleryTitle: "Blue-lit private energy.",
    galleryText:
      "Atmosphere cards for a refined VIP night: dark interiors, neon blue light, premium service and quiet exclusivity.",
    gallery: [
      "Neon blue luxury lounge",
      "VIP tables",
      "Stage lighting",
      "Premium bottle service",
      "Dark elegant interior",
      "Private lounge atmosphere"
    ],
    tableKicker: "VIP Table Options",
    tableTitle: "Choose the right setting for your night.",
    tableOptions: [
      [
        "Standard VIP Table",
        "Comfortable table setting, refined atmosphere and easy WhatsApp reservation."
      ],
      [
        "Premium VIP Table",
        "A more central setting, refined service flow and tailored night planning."
      ],
      [
        "Private Group Reservation",
        "Balanced space options for groups and private celebrations."
      ]
    ],
    detailsWhatsapp: "Details on WhatsApp",
    ctaKicker: "Reservation",
    ctaTitle: "Reserve Your VIP Night",
    ctaText:
      "For VIP reservations and details, contact Blue Night Club directly through WhatsApp.",
    locationTitle: "Location",
    locationText: "664G+JXW, Alayköy 99200",
    locationSubtext: "Direct navigation is available via Google Maps.",
    hoursTitle: "Opening Hours",
    hoursText: openingHours.en,
    footerRules: [
      "18+ only",
      "Reservation recommended.",
      "Management reserves the right of admission."
    ],
    footerDescription:
      "A premium WhatsApp reservation-focused VIP nightlife experience in Alayköy.",
    instagram: "Instagram"
  }
} satisfies Record<Language, Record<string, unknown>>;

const featureIcons = [Crown, GlassWater, Sparkles, ShieldCheck];
const visualCardIcons = [Crown, GlassWater, Music2];
const visualCardImages = [
  visualImages.vipTable,
  visualImages.service,
  visualImages.stage
] as const;
const galleryImages = [
  visualImages.atmosphere,
  visualImages.vipTable,
  visualImages.stage,
  visualImages.service,
  visualImages.lounge,
  visualImages.exterior
] as const;
const galleryAspectClasses = [
  "aspect-[16/11] md:col-span-2 md:row-span-2 md:aspect-auto",
  "aspect-[4/5]",
  "aspect-[16/11]",
  "aspect-[5/4]",
  "aspect-[4/5]",
  "aspect-[16/10]"
] as const;
const galleryPositionClasses = [
  "object-center",
  "object-[50%_45%]",
  "object-[50%_35%]",
  "object-[50%_50%]",
  "object-[50%_45%]",
  "object-[50%_52%]"
] as const;

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#top"
      className={`group flex shrink-0 items-center justify-start ${
        compact
          ? "h-[72px] w-[160px] sm:h-[84px] sm:w-[190px]"
          : "h-[78px] w-[205px] sm:h-[90px] sm:w-[238px] lg:h-[104px] lg:w-[280px]"
      }`}
      aria-label="Blue Night Club home"
    >
      <Image
        src={logoSrc}
        alt="Blue Night Club - Experience the Night"
        width={1672}
        height={941}
        className="h-full w-full object-contain opacity-95 mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_58%,rgba(0,0,0,0.9)_72%,transparent_100%)] drop-shadow-[0_0_18px_rgba(0,170,255,0.32)] transition duration-300 group-hover:drop-shadow-[0_0_28px_rgba(0,170,255,0.56)]"
      />
    </a>
  );
}

function LanguageSwitcher({
  language
}: {
  language: Language;
}) {
  return (
    <div
      className="flex rounded-full border border-sky-200/20 bg-black/28 p-1 text-[11px] font-bold tracking-[0.16em] text-sky-100/70 backdrop-blur-xl"
      aria-label="Language switcher"
    >
      {(["tr", "en"] as const).map((item) => (
        <a
          key={item}
          href={`/?lang=${item}`}
          data-testid={`language-${item}`}
          className={`rounded-full px-2.5 py-2 transition sm:px-3 ${
            language === item
              ? "bg-electric text-ink shadow-glow"
              : "hover:bg-white/10 hover:text-white"
          }`}
          aria-current={language === item ? "true" : undefined}
        >
          {item.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

function NavLinks({ labels }: { labels: string[] }) {
  const hrefs = ["#experience", "#gallery", "#location", "#contact"];

  return (
    <nav className="hidden items-center gap-1 rounded-full border border-sky-200/10 bg-black/18 px-2 py-1 text-xs font-semibold tracking-[0.08em] text-sky-50/72 backdrop-blur-xl lg:flex">
      {labels.map((label, index) => (
        <a
          key={label}
          href={hrefs[index]}
          className="rounded-full px-3 py-2 transition hover:bg-white/10 hover:text-white"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

function HeroLogo() {
  return (
    <div className="mb-5 flex justify-start sm:mb-6 lg:mb-7">
      <div className="relative aspect-[1672/941] w-[90vw] max-w-[700px] sm:w-[88vw] lg:w-[52vw]">
        <div className="absolute -inset-12 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.96)_0%,rgba(2,4,10,0.82)_48%,rgba(0,174,255,0.14)_62%,transparent_82%)] blur-2xl" />
        <div className="absolute -inset-8 bg-[radial-gradient(circle_at_50%_48%,rgba(0,174,255,0.16),rgba(2,4,10,0.4)_42%,transparent_72%)] blur-2xl" />
        <div className="absolute -inset-4 bg-[radial-gradient(circle_at_50%_50%,rgba(2,4,10,0.9),rgba(2,4,10,0.42)_55%,transparent_78%)]" />
        <Image
          src={logoSrc}
          alt="Blue Night Club logo"
          width={1672}
          height={941}
          priority
          className="relative h-full w-full scale-[1.03] object-contain opacity-95 mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_62%,rgba(0,0,0,0.9)_76%,transparent_100%)] drop-shadow-[0_0_28px_rgba(0,174,255,0.45)]"
        />
      </div>
    </div>
  );
}

function WhatsAppButton({
  label,
  className = ""
}: {
  label: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappHref}
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-electric px-6 py-4 text-center text-sm font-bold tracking-[0.08em] text-ink shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-sky-200 hover:shadow-[0_0_54px_rgba(0,170,255,0.42)] focus:outline-none focus:ring-2 focus:ring-sky-200 focus:ring-offset-2 focus:ring-offset-ink ${className}`}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
      {label}
    </a>
  );
}

function MapButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={mapsHref}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-sky-200/25 bg-white/5 px-6 py-4 text-center text-sm font-bold tracking-[0.08em] text-sky-50 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-sky-200/55 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:ring-offset-2 focus:ring-offset-ink ${className}`}
    >
      <MapPin className="size-5 shrink-0" aria-hidden="true" />
      {label}
    </a>
  );
}

function FloatingWhatsApp({ label }: { label: string }) {
  return (
    <a
      href={whatsappHref}
      className="group fixed bottom-4 right-4 z-50 flex items-center gap-3 sm:bottom-6 sm:right-6"
      aria-label={label}
    >
      <span className="pointer-events-none hidden rounded-full border border-sky-200/18 bg-black/70 px-4 py-2 text-xs font-semibold tracking-[0.08em] text-sky-50 opacity-0 shadow-line backdrop-blur-xl transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        {label}
      </span>
      <span className="relative grid size-12 place-items-center rounded-full border border-sky-200/30 bg-[radial-gradient(circle_at_35%_24%,rgba(224,242,254,0.38),rgba(0,170,255,0.82)_34%,rgba(2,4,10,0.94)_78%)] text-white shadow-[0_0_24px_rgba(0,170,255,0.42)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_0_38px_rgba(0,170,255,0.58)] sm:size-14">
        <span className="absolute inset-0 rounded-full border border-sky-300/40 animate-soft-pulse" />
        <MessageCircle className="relative size-5 sm:size-6" aria-hidden="true" />
      </span>
      <span className="sr-only">{label}</span>
    </a>
  );
}

export default async function Home({
  searchParams
}: {
  searchParams?: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const language: Language = params?.lang === "en" ? "en" : "tr";
  const t = content[language];

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-ink text-white">
      <section className="relative min-h-screen">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(0,174,255,0.32),transparent_28%),radial-gradient(circle_at_82%_42%,rgba(56,189,248,0.18),transparent_34%),linear-gradient(90deg,rgba(0,1,5,0.98)_0%,rgba(2,4,10,0.86)_46%,rgba(2,4,10,0.56)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,4,10,0.18)_0%,rgba(2,4,10,0.34)_52%,#02040a_100%)]" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[repeating-linear-gradient(115deg,rgba(125,211,252,0.07)_0px,rgba(125,211,252,0.07)_1px,transparent_1px,transparent_34px)] opacity-45" />

        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-5 sm:px-8 lg:px-10">
          <header className="glass-panel mx-auto flex w-full max-w-7xl items-center justify-between gap-3 rounded-full px-3 py-2 sm:px-5 lg:px-6">
            <Logo />
            <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3 lg:justify-between">
              <NavLinks labels={t.nav as string[]} />
              <div className="flex items-center justify-end gap-2 sm:gap-3">
                <LanguageSwitcher language={language} />
                <WhatsAppButton
                  label={t.reserve as string}
                  className="hidden md:inline-flex"
                />
                <a
                  href={whatsappHref}
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-sky-200/30 bg-sky-300/10 text-sky-100 shadow-glow transition hover:bg-sky-300/20 md:hidden"
                  aria-label={t.reserve as string}
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </header>

          <div className="grid flex-1 items-center gap-12 py-12 sm:py-12 lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-12 lg:py-8 xl:grid-cols-[minmax(0,1fr)_500px]">
            <div className="animate-rise max-w-3xl">
              <HeroLogo />
              <p className="mb-4 inline-flex items-center gap-2 border border-sky-200/20 bg-sky-300/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-sky-100 shadow-line backdrop-blur-md sm:mb-5">
                <Moon className="size-4" aria-hidden="true" />
                {t.heroKicker as string}
              </p>
              <h1 className="max-w-4xl text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
                {t.tagline as string}
              </h1>
              <p className="mt-4 text-base font-medium uppercase tracking-[0.22em] text-electric sm:text-lg">
                {t.brand as string}
              </p>
              <p className="mt-6 max-w-2xl text-[15px] leading-7 text-sky-50/82 sm:text-xl sm:leading-8">
                {t.heroText as string}
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:mt-10 sm:flex-row">
                <WhatsAppButton label={t.reserve as string} />
                <MapButton label={t.mapHero as string} />
              </div>
            </div>

            <aside className="glass-panel animate-float rounded-[28px] p-5 lg:justify-self-end lg:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-sky-200/12 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-sky-200/70">
                    {t.reservationFocus as string}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-white">
                    {t.vipByWhatsapp as string}
                  </h2>
                </div>
                <Music2 className="size-8 text-electric" aria-hidden="true" />
              </div>
              <p className="py-5 text-sm leading-7 text-sky-50/70">
                {t.reservationFocusText as string}
              </p>
              <div className="grid gap-3">
                <div className="flex items-center gap-3 rounded-2xl border border-sky-200/12 bg-white/[0.035] p-4">
                  <Timer className="size-5 text-electric" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.hoursTitle as string}
                    </p>
                    <p className="text-xs text-sky-50/62">{t.hoursText as string}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-sky-200/12 bg-white/[0.035] p-4">
                  <MapPin className="size-5 text-electric" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.locationTitle as string}
                    </p>
                    <p className="text-xs text-sky-50/62">{t.locationText as string}</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="relative min-h-[420px] overflow-hidden rounded-[28px] border border-sky-200/12 bg-midnight shadow-[0_28px_90px_rgba(0,0,0,0.36),0_0_44px_rgba(0,170,255,0.1)] sm:min-h-[500px]">
            <Image
              src={visualImages.atmosphere}
              alt={t.feelTitle as string}
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,4,10,0.88)_0%,rgba(2,4,10,0.36)_52%,rgba(2,4,10,0.78)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_28%,rgba(0,174,255,0.32),transparent_34%),linear-gradient(180deg,transparent,rgba(2,4,10,0.88))]" />
            <div className="relative flex min-h-[420px] max-w-2xl flex-col justify-end p-6 sm:min-h-[500px] sm:p-10 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-electric">
                {t.galleryKicker as string}
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-6xl">
                {t.feelTitle as string}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-sky-50/78 sm:text-lg">
                {t.feelText as string}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="relative bg-[linear-gradient(180deg,#02040a_0%,#07111f_55%,#02040a_100%)] px-5 py-20 sm:px-8 lg:px-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/35 to-transparent" />
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-electric">
                {t.vipKicker as string}
              </p>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
                {t.vipTitle as string}
              </h2>
            </div>
            <p className="max-w-3xl text-base leading-8 text-sky-50/72 sm:text-lg">
              {t.vipText as string}
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {(t.visualCards as string[][]).map((card, index) => (
              <article
                key={card[0]}
                className="premium-image-card group overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(0,170,255,0.22),transparent_34%),linear-gradient(135deg,#07111f,#02040a)] sm:h-72 lg:h-80">
                  <Image
                    src={visualCardImages[index]}
                    alt={card[0]}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,4,10,0.08),rgba(2,4,10,0.86)),radial-gradient(circle_at_22%_24%,rgba(0,174,255,0.24),transparent_35%)]" />
                </div>
                <div className="p-5 sm:p-6">
                  <span className="mb-4 grid size-12 place-items-center rounded-2xl border border-sky-200/18 bg-sky-300/10 text-electric shadow-[0_0_22px_rgba(0,170,255,0.12)]">
                    {(() => {
                      const Icon = visualCardIcons[index];
                      return <Icon className="size-6" aria-hidden="true" />;
                    })()}
                  </span>
                  <h3 className="text-xl font-semibold text-white">{card[0]}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-sky-50/66">{card[1]}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {(t.features as string[][]).map((feature, index) => {
              const Icon = featureIcons[index];
              return (
                <article key={feature[0]} className="glass-card group flex h-full flex-col p-6">
                  <span className="grid size-14 place-items-center rounded-2xl border border-sky-200/18 bg-sky-300/10 text-sky-100 transition group-hover:border-sky-200/45 group-hover:bg-sky-300/15">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">{feature[0]}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-sky-50/62">{feature[1]}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.72fr] lg:items-stretch">
            <div className="glass-panel p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-200/55">
                {t.privateKicker as string}
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {t.privateTitle as string}
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-sky-50/68 sm:text-base">
                {t.privateText as string}
              </p>
            </div>
            <div className="premium-image-card relative min-h-64 overflow-hidden p-6">
              <Image
                src={visualImages.lounge}
                alt={t.privateTitle as string}
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover opacity-72"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,4,10,0.18),rgba(2,4,10,0.86)),radial-gradient(circle_at_30%_22%,rgba(0,170,255,0.26),transparent_34%)]" />
              <Diamond className="absolute right-6 top-6 size-8 text-sky-100/45" aria-hidden="true" />
              <p className="relative mt-28 max-w-xs text-sm leading-7 text-sky-50/70">
                {t.privateMood as string}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-ink px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-electric">
                {t.galleryKicker as string}
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-5xl">
                {t.galleryTitle as string}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-sky-50/58">
              {t.galleryText as string}
            </p>
          </div>

          <div className="mt-10 grid auto-rows-[240px] gap-4 md:grid-cols-2 lg:grid-cols-3">
            {(t.gallery as string[]).map((item, index) => (
              <a
                key={item}
                href={`#gallery-lightbox-${index}`}
                className={`group relative overflow-hidden rounded-[22px] border border-sky-200/12 bg-[radial-gradient(circle_at_30%_20%,rgba(0,170,255,0.18),transparent_36%),linear-gradient(135deg,#07111f,#02040a)] shadow-[0_18px_60px_rgba(0,0,0,0.25),0_0_28px_rgba(0,170,255,0.08)] ${galleryAspectClasses[index]}`}
              >
                <Image
                  src={galleryImages[index]}
                  alt={item}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className={`object-cover transition duration-700 group-hover:scale-105 ${galleryPositionClasses[index]}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/32 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-sky-100/52">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-white">{item}</h3>
                </div>
              </a>
            ))}
          </div>

          {(t.gallery as string[]).map((item, index) => (
            <div
              id={`gallery-lightbox-${index}`}
              key={`lightbox-${item}`}
              className="lightbox fixed inset-0 z-[80] place-items-center bg-black/88 p-4 backdrop-blur-xl"
            >
              <a
                href="#gallery"
                className="absolute inset-0"
                aria-label="Close gallery preview"
              />
              <div className="relative z-10 aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-[24px] border border-sky-200/22 bg-midnight shadow-[0_0_70px_rgba(0,170,255,0.24)]">
                <Image
                  src={galleryImages[index]}
                  alt={item}
                  fill
                  sizes="(min-width: 1024px) 960px, 94vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/88 to-transparent p-5">
                  <p className="text-lg font-semibold text-white">{item}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#02040a,#07111f_52%,#02040a)] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-electric">
              {t.tableKicker as string}
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">
              {t.tableTitle as string}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {(t.tableOptions as string[][]).map((option, index) => (
              <article
                key={option[0]}
                className={`glass-card group flex min-h-[300px] flex-col justify-between p-6 sm:p-7 ${
                  index === 1 ? "md:-mt-5" : index === 2 ? "md:mt-8" : ""
                }`}
              >
                <div>
                  <span className="grid size-14 place-items-center rounded-2xl border border-sky-200/18 bg-sky-300/10 text-electric">
                    {index + 1}
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{option[0]}</h3>
                  <p className="mt-4 text-[15px] leading-7 text-sky-50/66">
                    {option[1]}
                  </p>
                </div>
                <a
                  href={whatsappHref}
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-sky-200/22 bg-sky-300/10 px-5 py-3 text-sm font-bold tracking-[0.08em] text-sky-50 transition hover:border-sky-200/45 hover:bg-sky-300/18"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {t.detailsWhatsapp as string}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative bg-[linear-gradient(180deg,#02040a,#07111f)] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel flex flex-col items-start justify-between gap-8 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-200/60">
                {t.ctaKicker as string}
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
                {t.ctaTitle as string}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-sky-50/70">
                {t.ctaText as string}
              </p>
            </div>
            <WhatsAppButton label={t.reserve as string} className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      <section id="location" className="bg-ink px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <div className="relative min-h-[380px] overflow-hidden rounded-[28px] border border-sky-200/14 bg-midnight shadow-[0_24px_80px_rgba(0,0,0,0.3),0_0_42px_rgba(0,170,255,0.1)] sm:min-h-[500px]">
            <iframe
              title="Blue Night Club map"
              src="https://www.google.com/maps?q=664G%2BJXW%2C%20Alayk%C3%B6y%2099200&output=embed"
              className="absolute inset-0 h-full w-full opacity-80 grayscale invert"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_34%_24%,rgba(0,174,255,0.22),transparent_34%),linear-gradient(180deg,rgba(2,4,10,0.2),rgba(2,4,10,0.58))]" />
          </div>

          <div className="glass-panel rounded-[28px] p-6 sm:p-8">
            <MapPin className="size-8 text-electric" aria-hidden="true" />
            <h2 className="mt-5 text-3xl font-semibold text-white">
              {t.locationTitle as string}
            </h2>
            <p className="mt-4 text-lg text-sky-50/78">{t.locationText as string}</p>
            <p className="mt-2 text-sm text-sky-100/52">
              {t.locationSubtext as string}
            </p>
            <div className="mt-7 flex items-center gap-3 rounded-2xl border border-sky-200/12 bg-white/[0.035] p-4">
              <Timer className="size-5 text-electric" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">{t.hoursTitle as string}</p>
                <p className="text-xs text-sky-50/62">{t.hoursText as string}</p>
              </div>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <WhatsAppButton label={t.reserve as string} className="w-full px-5" />
              <MapButton label={t.mapLocation as string} className="w-full px-5" />
            </div>
          </div>
        </div>
      </section>

      <footer className="relative bg-[#010308] px-5 py-14 sm:px-8 lg:px-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div className="max-w-md">
            <Logo compact />
            <p className="mt-5 text-sm uppercase tracking-[0.2em] text-sky-100/60">
              {t.tagline as string}
            </p>
            <p className="mt-5 text-[15px] leading-7 text-sky-50/58">
              {t.footerDescription as string}
            </p>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">
              {t.locationTitle as string}
            </h3>
            <p className="mt-4 text-[15px] leading-7 text-sky-50/70">
              {t.locationText as string}
            </p>
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-electric">
              {t.hoursTitle as string}
            </p>
            <p className="mt-3 text-[15px] text-sky-50/70">{t.hoursText as string}</p>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-electric">
              {t.ctaKicker as string}
            </h3>
            <div className="mt-5 grid gap-3">
              <a
                href={whatsappHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-electric px-5 py-3 text-sm font-bold tracking-[0.08em] text-ink transition hover:bg-sky-200"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href="#"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-sky-200/18 bg-white/[0.035] px-5 py-3 text-sm font-bold tracking-[0.08em] text-sky-50 transition hover:bg-white/[0.07]"
              >
                {t.instagram as string}
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-5 border-t border-sky-200/10 pt-8 text-sm leading-7 text-sky-100/45 md:flex-row md:items-end md:justify-between">
          <div>
            {(t.footerRules as string[]).map((rule) => (
              <p key={rule}>{rule}</p>
            ))}
          </div>
          <p className="text-sky-100/38">
            © 2026 Blue Night Club. All rights reserved.
          </p>
        </div>
      </footer>

      <FloatingWhatsApp label={t.bubble as string} />
    </main>
  );
}
