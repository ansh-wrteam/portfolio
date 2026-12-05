import { asset } from "@/utils/asset";

export type Project = {
  // Card + header
  title: string;
  slug: string;
  category: string[];
  img: string;
  // Show the header image whole (for portrait posts) instead of cropping it
  imgContain?: boolean;

  // Sticky details (only filled fields are shown)
  client?: string;
  services?: string;
  tools?: string;
  format?: string;
  live?: string;
  // Figma file URL (UI/UX projects): cards open it, the project page embeds it
  figma?: string;
  // "presentation": shown in the Presentation Work tab instead of UI|UX Work
  kind?: "presentation";

  // Content
  overview: string;
  objective?: string;
  process?: string;
  impact?: string;

  // All exported artwork for this project
  gallery: { src: string; alt: string; wide?: boolean; group?: string }[];
  // Columns per gallery group on desktop (default 3), so every row is filled
  groupCols?: Record<string, number>;
};

const W = asset("/images/work");

// Promo videos (shown in the "Promo Videos" tab on /projects)
export type PromoVideo = { title: string; tagline: string; src: string; poster: string };

export const promoVideos: PromoVideo[] = [
  {
    title: "Merloc",
    tagline: "Marketplace App Promo Video",
    src: asset("/videos/merloc-promo.mp4"),
    poster: asset("/videos/merloc-promo-poster.jpg"),
  },
  {
    title: "SellBuyGy",
    tagline: "Buy, Sell & Discover Marketplace Promo Video",
    src: asset("/videos/sellbuygy-promo.mp4"),
    poster: asset("/videos/sellbuygy-promo-poster.jpg"),
  },
];

export const projects: Project[] = [
  {
    title: "Graphics Work",
    slug: "graphics-work",
    category: ["Social Media", "Branding", "Graphic Design"],
    img: `${W}/aqualite-mokka.png`,
    imgContain: true,
    client: "Sojitra, Natural, Aqua Lite, GXI Group & more",
    services: "Social Media Posts, Product Creatives, Festive Posts",
    tools: "Photoshop",
    format: "1080×1080, 1080×1350",
    overview:
      "A collection of social media and product creatives for brands across food, FMCG, retail, real estate, logistics, and digital services. It includes product launches, festive greetings, service promotions, and campaign posts in English, Gujarati, and Hindi.",
    objective:
      "Give every brand a recognisable visual style on social media, and make each post stop the scroll and lead to a clear action, whether that is ordering a product, contacting the team, or visiting a showroom.",
    process:
      "Each brand gets its own system: Sojitra's warm cream palette with hand-drawn village artwork, Natural's bold blue, yellow, and green layouts with Gujarati typography, clean festive and corporate posts for GXI Group and GR Global, and premium dark photography for Aqua Lite. Product compositing, strong headline typography, and consistent contact strips keep every post on-brand and easy to act on.",
    groupCols: {
      "Brand Campaigns & Festive Posts": 5,
      "Sojitra A2 Gir Cow Ghee": 5,
      "Natural Groundnut Oil": 5,
    },
    gallery: [
      { src: `${W}/aqualite-mokka.png`, alt: "Aqua Lite: The warmth of Mokka", group: "Brand Campaigns & Festive Posts" },
      { src: `${W}/goverdhan-greens.png`, alt: "Goverdhan Greens: a plot today, a place to call home tomorrow", group: "Brand Campaigns & Festive Posts" },
      { src: `${W}/gxi-linkedin.png`, alt: "GXI LinkedIn post: five questions every client asks", group: "Brand Campaigns & Festive Posts" },
      { src: `${W}/gxi-christmas.png`, alt: "GXI Merry Christmas post", group: "Brand Campaigns & Festive Posts" },
      { src: `${W}/grglobal-new-year.png`, alt: "GR Global Happy New Year post", group: "Brand Campaigns & Festive Posts" },
      { src: `${W}/sojitra-1.jpg`, alt: "Sojitra ghee post 1", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-2.jpg`, alt: "Sojitra ghee post 2", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-3.jpg`, alt: "Sojitra ghee post 3", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-4.jpg`, alt: "Sojitra ghee post 4", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-5.jpg`, alt: "Sojitra ghee post 5", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-6.jpg`, alt: "Sojitra ghee post 6", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-7.jpg`, alt: "Sojitra ghee post 7", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-8.jpg`, alt: "Sojitra ghee post 8", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-9.jpg`, alt: "Sojitra ghee post 9", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/sojitra-10.jpg`, alt: "Sojitra ghee post 10", group: "Sojitra A2 Gir Cow Ghee" },
      { src: `${W}/natural-oil-1.jpg`, alt: "Natural groundnut oil post 1", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-2.jpg`, alt: "Natural groundnut oil post 2", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-3.jpg`, alt: "Natural groundnut oil post 3", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-4.jpg`, alt: "Natural groundnut oil post 4", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-5.jpg`, alt: "Natural groundnut oil post 5", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-6.jpg`, alt: "Natural groundnut oil post 6", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-7.jpg`, alt: "Natural groundnut oil post 7", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-8.jpg`, alt: "Natural groundnut oil post 8", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-9.jpg`, alt: "Natural groundnut oil post 9", group: "Natural Groundnut Oil" },
      { src: `${W}/natural-oil-10.jpg`, alt: "Natural groundnut oil post 10", group: "Natural Groundnut Oil" },
    ],
  },
  {
    title: "Gurlisting Campaign",
    slug: "gurlisting-campaign",
    category: ["Social Media", "Web Banners", "Graphic Design"],
    img: `${W}/gurlisting-cover.png`,
    client: "Gurlisting",
    services: "Web Banners, App Banners, Social Media Posts",
    tools: "Photoshop, Figma",
    format: "1920×700, 1080×1350, 358×170",
    overview:
      "A complete visual campaign for Gurlisting, a real estate listing platform for buying and renting homes, villas, and apartments. The set includes website hero banners, in-app banners, and a series of social media posts that promote verified listings and the platform for agents.",
    objective:
      "Create one consistent visual language across web, app, and social media that builds trust in verified listings, highlights premium properties, and encourages both home seekers and agents to download the app.",
    process:
      "I built the campaign around Gurlisting's green brand colour, with clean white space, bold headlines, and real property photography. Hexagon image frames, curved photo masks, and icon-led feature points make the key benefits quick to scan. Each layout ends with clear store badges and the website so every piece drives action.",
    gallery: [
      { src: `${W}/gurlisting-web-banner-1.png`, alt: "Gurlisting web banner: Discover verified homes", wide: true },
      { src: `${W}/gurlisting-web-banner-2.png`, alt: "Gurlisting web banner: Buy and rent, own your next move", wide: true },
      { src: `${W}/gurlisting-post-comparison.png`, alt: "Gurlisting post: traditional platforms vs Gurlisting" },
      { src: `${W}/gurlisting-post-premium.png`, alt: "Gurlisting post: premium real estate listing" },
      { src: `${W}/gurlisting-post-luxury.png`, alt: "Gurlisting post: move into luxury" },
      { src: `${W}/gurlisting-post-agents.png`, alt: "Gurlisting post: where modern agents grow faster" },
      { src: `${W}/gurlisting-app-banner-1.png`, alt: "Gurlisting in-app banner 1" },
      { src: `${W}/gurlisting-app-banner-2.png`, alt: "Gurlisting in-app banner 2" },
    ],
  },
  {
    title: "App Store Screenshots",
    slug: "app-store-screenshots",
    category: ["UI/UX", "App Store Graphics"],
    img: `${W}/screens-cover.png`,
    services: "App Store & Play Store Screenshots, Feature Graphic",
    tools: "Figma, Photoshop",
    format: "1080×1920, 1284×2778, 1024×500",
    overview:
      "Store listing screenshot sets for several marketplace and real estate apps, including Gurlisting, ProHouse.kg, Amazu, and Jarnak.kg. The sets were created in English, Spanish, French, Russian, and Kyrgyz for different markets.",
    objective:
      "Show each app's key features (home, categories, listing details, posting ads, chat, subscriptions, and dark mode) in a clear, attractive flow that turns store visitors into downloads.",
    process:
      "Each set follows a consistent system: a short headline per screen, real app UI placed in angled device mockups, and brand colours with supporting icons. Screens are arranged as a continuous story so the full set reads smoothly when users scroll through the store listing.",
    groupCols: {
      "Feature Graphics": 2,
    },
    gallery: [
      { src: `${W}/screens-gurlisting.png`, alt: "Gurlisting app store screenshots", wide: true, group: "Screenshot Sets" },
      { src: `${W}/screens-set-3.png`, alt: "Marketplace app store screenshots (Spanish)", wide: true, group: "Screenshot Sets" },
      { src: `${W}/screens-feature-graphic.png`, alt: "Gurlisting Play Store feature graphic", group: "Feature Graphics" },
      { src: `${W}/feature-graphic-1.png`, alt: "Amazu Play Store feature graphic (French)", group: "Feature Graphics" },
      { src: `${W}/feature-graphic-2.png`, alt: "ProHouse.kg Play Store feature graphic (Russian)", group: "Feature Graphics" },
      { src: `${W}/feature-graphic-3.png`, alt: "Jarnak.kg Play Store feature graphic (Kyrgyz)", group: "Feature Graphics" },
    ],
  },
  {
    title: "Servly – Home Service UI Kit",
    slug: "home-service-ui-kit",
    category: ["UI/UX", "Mobile App", "UI Kit"],
    img: `${W}/uiux-home-service.png`,
    imgContain: true,
    services: "Mobile App UI Design, Design System",
    tools: "Figma",
    format: "100+ Mobile Screens",
    figma: "https://www.figma.com/design/65ztv9IaKwtUafqkmSQ8qo/Home-Service-UI-kit?node-id=790-11540",
    overview:
      "Servly is an on-demand home service app UI kit with more than 100 mobile screens. It covers both sides of the service: a customer app for finding and booking services, and a provider app for managing jobs and booking requests.",
    objective:
      "Make booking a home service, from cleaning and plumbing to painting and appliance repair, quick and clear for customers, and give providers a simple dashboard for their daily jobs, earnings, and new requests.",
    process:
      "I designed the full flow: onboarding, phone verification, location access, service categories, service details, scheduling, booking confirmation, and the provider's job dashboard. Every screen is built with auto layout on a shared design system with a bright blue palette, so layouts are fully customizable.",
    gallery: [
      { src: `${W}/uiux-home-service.png`, alt: "Servly home service app UI kit" },
    ],
  },
  {
    title: "Bondly – Dating & Social App UI Kit",
    slug: "dating-app-ui-kit",
    category: ["UI/UX", "Mobile App", "UI Kit"],
    img: `${W}/uiux-bondly-dating.png`,
    imgContain: true,
    services: "Mobile App UI Design, Design System",
    tools: "Figma",
    format: "80+ Mobile Screens",
    figma: "https://www.figma.com/design/5xUPq0AxAErqhrZUk9qI2X/Bondly-%E2%80%93-Dating---Social-App-UI-Kit?node-id=857-9256",
    overview:
      "Bondly is a dating and social app UI kit with more than 80 mobile screens. It brings together matching, nearby people, local events, and a map view in one friendly, modern experience.",
    objective:
      "Help people find meaningful connections through shared interests, and make the profile setup feel personal and easy so users complete it and start matching faster.",
    process:
      "I designed a step-by-step onboarding that collects basic info, relationship goals, personality, interests, education, lifestyle, and photos, followed by matching, nearby events, and map discovery. A pink brand palette, warm visuals, Google Fonts, a design system, and well-organized layers keep the kit consistent and easy to customize.",
    gallery: [
      { src: `${W}/uiux-bondly-dating.png`, alt: "Bondly dating and social app UI kit" },
    ],
  },
  {
    title: "CropCore – Smart Farming UI Kit",
    slug: "cropcore-ui-kit",
    category: ["UI/UX", "Mobile App", "UI Kit"],
    img: `${W}/uiux-cropcore.png`,
    imgContain: true,
    services: "Mobile App UI Design, Design System",
    tools: "Figma",
    format: "70+ Mobile Screens",
    figma: "https://www.figma.com/design/S2GpNP1VsGBx37ftwTSt4M/Cropcore-UI-kit?node-id=685-19571",
    overview:
      "CropCore is a smart and modern farming app UI kit with more than 70 mobile screens. It helps farmers manage their fields, daily tasks, weather, crop alerts, and local market rates from one place.",
    objective:
      "Give farmers a simple daily view of what needs attention, from irrigation and harvest tasks to pest risks and weather changes, and connect them to a marketplace for seeds, fertilizer, and equipment.",
    process:
      "I designed the home dashboard with today's forecast, field status, and tasks, then built out weather details, field management, alerts, the marketplace, and mandi price tracking. A warm orange palette, clear status labels, Google Fonts, a design system, and well-organized layers keep the kit easy to read and customize.",
    gallery: [
      { src: `${W}/uiux-cropcore.png`, alt: "CropCore smart farming app UI kit" },
    ],
  },
  {
    title: "PlugNPark – EV Charging & Parking UI Kit",
    slug: "plugnpark-ui-kit",
    category: ["UI/UX", "Mobile App", "UI Kit"],
    img: `${W}/uiux-plugnpark.png`,
    imgContain: true,
    services: "Mobile App UI Design, Design System",
    tools: "Figma",
    format: "60+ Mobile Screens",
    figma: "https://www.figma.com/design/sBPOq9eIAi6PqKkGKLl1PQ/Plugnpark-UI-Kit?node-id=1130-17238",
    overview:
      "PlugNPark is an EV charging and parking app UI kit with more than 60 mobile screens. It lets drivers find nearby charging stations and parking, book a slot, and track their EV's charging and consumption.",
    objective:
      "Make it quick for EV drivers to find an available charger or parking spot, see the distance, rating, and slots at a glance, and keep an eye on charging history and energy use.",
    process:
      "I designed station discovery with a map view, station details with photos and availability, slot booking, live charging sessions, a wallet, and an EV performance screen with consumption charts and charging history. A fresh green palette, auto layout, Google Fonts, a design system, and organized layers keep it fully customizable.",
    gallery: [
      { src: `${W}/uiux-plugnpark.png`, alt: "PlugNPark EV charging and parking app UI kit" },
    ],
  },

  // ===== Presentation Work =====
  {
    title: "Foxora – E-Learning App Presentation",
    slug: "foxora-presentation",
    kind: "presentation",
    category: ["Presentation", "Marketplace Graphics"],
    img: `${W}/foxora-cover.png`,
    imgContain: true,
    services: "Product Presentation, Thumbnails, Preview Slides",
    tools: "Figma",
    format: "Flutter Code · 25+ Screens",
    overview:
      "A marketplace presentation for Foxora, an online course learning app sold as Flutter code with a Figma file. The set includes the main thumbnail and preview slides that explain the app's screens and features.",
    objective:
      "Show buyers at a glance what they get: 25+ screens, light and dark themes, multi-language support with RTL, and a clean feature-first architecture.",
    process:
      "I built the slides around the app's soft blue palette, with real screens in device mockups, floating feature callouts, and Android and iOS badges. Short headlines and checklists keep the technical points easy to scan.",
    gallery: [
      { src: `${W}/pres-foxora-02.jpg`, alt: "Foxora e-learning app presentation, slide 1", wide: true },
      { src: `${W}/pres-foxora-03.jpg`, alt: "Foxora e-learning app presentation, slide 2", wide: true },
      { src: `${W}/pres-foxora-04.jpg`, alt: "Foxora e-learning app presentation, slide 3", wide: true },
      { src: `${W}/pres-foxora-05.jpg`, alt: "Foxora e-learning app presentation, slide 4", wide: true },
      { src: `${W}/pres-foxora-06.jpg`, alt: "Foxora e-learning app presentation, slide 5", wide: true },
      { src: `${W}/pres-foxora-07.jpg`, alt: "Foxora e-learning app presentation, slide 6", wide: true },
      { src: `${W}/pres-foxora-08.jpg`, alt: "Foxora e-learning app presentation, slide 7", wide: true },
      { src: `${W}/pres-foxora-09.jpg`, alt: "Foxora e-learning app presentation, slide 8", wide: true },
    ],
  },
  {
    title: "Bondly – Dating App Code Presentation",
    slug: "bondly-presentation",
    kind: "presentation",
    category: ["Presentation", "Marketplace Graphics"],
    img: `${W}/bondly-code-cover.png`,
    imgContain: true,
    services: "Product Presentation, Promo Banners, Preview Slides",
    tools: "Figma",
    format: "Flutter Code · 33 Widgets · 56 Routes",
    overview:
      "A marketplace presentation for the Bondly dating and social app Flutter code. It includes promo banners, store-style screenshots, and a full set of preview slides for each marketplace listing.",
    objective:
      "Turn a code template into a clear product story: 33 shared widgets, 56 named routes, light and dark themes, Android and iOS support, and RTL.",
    process:
      "I used Bondly's pink brand gradient with real app screens, heart-icon feature lists, and platform badges, then adapted the layout to each marketplace's required banner and preview sizes.",
    gallery: [
      { src: `${W}/pres-bondly-01.jpg`, alt: "Bondly dating app code presentation, slide 1", wide: true },
      { src: `${W}/pres-bondly-02.jpg`, alt: "Bondly dating app code presentation, slide 2", wide: true },
      { src: `${W}/pres-bondly-03.jpg`, alt: "Bondly dating app code presentation, slide 3", wide: true },
      { src: `${W}/pres-bondly-04.jpg`, alt: "Bondly dating app code presentation, slide 4", wide: true },
      { src: `${W}/pres-bondly-05.jpg`, alt: "Bondly dating app code presentation, slide 5", wide: true },
      { src: `${W}/pres-bondly-06.jpg`, alt: "Bondly dating app code presentation, slide 6", wide: true },
      { src: `${W}/pres-bondly-07.jpg`, alt: "Bondly dating app code presentation, slide 7", wide: true },
      { src: `${W}/pres-bondly-08.jpg`, alt: "Bondly dating app code presentation, slide 8", wide: true },
      { src: `${W}/pres-bondly-09.jpg`, alt: "Bondly dating app code presentation, slide 9", wide: true },
    ],
  },
  {
    title: "Musinto – Music App Code Presentation",
    slug: "musinto-presentation",
    kind: "presentation",
    category: ["Presentation", "Marketplace Graphics"],
    img: `${W}/pres-musinto.png`,
    imgContain: true,
    services: "Product Presentation, Preview Slides",
    tools: "Figma",
    format: "Flutter Code · 20 Routes · 55 Widgets",
    overview:
      "A presentation for Musinto, a music app Flutter code template for Android and iOS. The slides walk through the intro, shared widgets, architecture, persistence, device features, routing, themes, RTL support, the design system, and platform support.",
    objective:
      "Explain the technical value of the template to developers in a bold, visual way, so they understand what is already built before they buy.",
    process:
      "I paired big, confident headlines with a coral accent, real app screens on a vinyl motif, terminal snippets, and pill-shaped stats like 20 routes, 55 widgets, and RTL support.",
    gallery: [
      { src: `${W}/pres-musinto-02.jpg`, alt: "Musinto music app code presentation, slide 2", wide: true },
      { src: `${W}/pres-musinto-03.jpg`, alt: "Musinto music app code presentation, slide 3", wide: true },
      { src: `${W}/pres-musinto-04.jpg`, alt: "Musinto music app code presentation, slide 4", wide: true },
      { src: `${W}/pres-musinto-05.jpg`, alt: "Musinto music app code presentation, slide 5", wide: true },
      { src: `${W}/pres-musinto-06.jpg`, alt: "Musinto music app code presentation, slide 6", wide: true },
      { src: `${W}/pres-musinto-07.jpg`, alt: "Musinto music app code presentation, slide 7", wide: true },
      { src: `${W}/pres-musinto-08.jpg`, alt: "Musinto music app code presentation, slide 8", wide: true },
      { src: `${W}/pres-musinto-09.jpg`, alt: "Musinto music app code presentation, slide 9", wide: true },
    ],
  },
  {
    title: "Aurenix – AI Assistant App Presentation",
    slug: "aurenix-presentation",
    kind: "presentation",
    category: ["Presentation", "Marketplace Graphics"],
    img: `${W}/pres-aurnix.png`,
    imgContain: true,
    services: "Product Presentation, Thumbnail, Cover, Preview Slides",
    tools: "Figma",
    format: "Flutter Code · 24 App Screens",
    overview:
      "A marketplace presentation for Aurenix, an AI assistant app built with Flutter. The set includes the main thumbnail, a cover image, and seven preview slides.",
    objective:
      "Present an AI chat app as a premium, ready-to-customize product, highlighting multimodal chat and live voice, projects and collaboration, AI presets, and multi-language support.",
    process:
      "I used a deep blue gradient, glass-style feature cards, and a striking hand-held phone mockup to give the product a modern, high-tech feel, with Android, Flutter, and iOS badges to show platform support.",
    gallery: [
      { src: `${W}/pres-aurenix-02.jpg`, alt: "Aurenix AI assistant app presentation, slide 2", wide: true },
      { src: `${W}/pres-aurenix-03.jpg`, alt: "Aurenix AI assistant app presentation, slide 3", wide: true },
      { src: `${W}/pres-aurenix-04.jpg`, alt: "Aurenix AI assistant app presentation, slide 4", wide: true },
      { src: `${W}/pres-aurenix-05.jpg`, alt: "Aurenix AI assistant app presentation, slide 5", wide: true },
      { src: `${W}/pres-aurenix-06.jpg`, alt: "Aurenix AI assistant app presentation, slide 6", wide: true },
    ],
  },
];
