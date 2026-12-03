"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import Link from "next/link";

const WHATSAPP_NUMBER = "919938202861";

type LangCode = "en" | "hi" | "or" | "gu";

interface FollowUpChip {
  label: string;
  prompt: string;
}

interface MessageItem {
  id: string;
  sender: "ai" | "user";
  lang: LangCode;
  text: string;
  actionLabel?: string;
  actionHref?: string;
  whatsappBrief?: string;
  downloadableBrief?: string;
  followUps?: FollowUpChip[];
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function createUid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const LANG_OPTIONS: { code: LangCode; label: string; speechLang: string }[] = [
  { code: "en", label: "EN", speechLang: "en-IN" },
  { code: "hi", label: "Hinglish", speechLang: "hi-IN" },
  { code: "or", label: "ଓଡ଼ିଆ", speechLang: "or-IN" },
  { code: "gu", label: "ગુજરાતી", speechLang: "gu-IN" },
];

const QUICK_PROMPTS_BY_LANG: Record<
  LangCode,
  { label: string; question: string }[]
> = {
  en: [
    {
      label: "01 // Services",
      question: "What architectural and interior services do you offer?",
    },
    {
      label: "02 // Studio HQ",
      question: "Where is AuraLine studio in Balasore and what are the timings?",
    },
    {
      label: "03 // Gallery",
      question: "Show me villas, bungalows, and interior projects",
    },
    {
      label: "04 // Vastu & Cost",
      question: "How do Vastu, costing, and project timelines work?",
    },
  ],
  hi: [
    {
      label: "01 // Services",
      question: "AuraLine kya architectural aur interior services deta hai?",
    },
    {
      label: "02 // Balasore Studio",
      question: "Balasore studio ka address aur timing kya hai?",
    },
    {
      label: "03 // Villa & Interior",
      question: "Mujhe villas aur interior design gallery dikhaiye",
    },
    {
      label: "04 // Vastu & Budget",
      question:
        "Ghar banane ka kharcha, Vastu aur timeline kaise decide hota hai?",
    },
  ],
  or: [
    {
      label: "01 // ସେବା",
      question: "AuraLine କେଉଁ ଆର୍କିଟେକ୍ଚର ଓ ଇଣ୍ଟେରିୟର ସେବା ପ୍ରଦାନ କରେ?",
    },
    {
      label: "02 // ବାଲେଶ୍ୱର ଷ୍ଟୁଡିଓ",
      question: "ବାଲେଶ୍ୱର ଷ୍ଟୁଡିଓର ଠିକଣା ଓ ସମୟ କଣ?",
    },
    {
      label: "03 // ଗ୍ୟାଲେରୀ",
      question: "ଭିଲା ଓ ଇଣ୍ଟେରିୟର ଡିଜାଇନ୍ ପ୍ରୋଜେକ୍ଟ ଦେଖାନ୍ତୁ",
    },
    {
      label: "04 // ବାସ୍ତୁ ଓ ଖର୍ଚ୍ଚ",
      question: "ବାସ୍ତୁ, ଖର୍ଚ୍ଚ ଓ ପ୍ରୋଜେକ୍ଟ ସମୟ ବିଷୟରେ କୁହନ୍ତୁ",
    },
  ],
  gu: [
    {
      label: "01 // સેવાઓ",
      question: "AuraLine કઈ આર્કિટેક્ચર અને ઇન્ટિરિયર સેવાઓ આપે છે?",
    },
    {
      label: "02 // સ્ટુડિયો",
      question: "બાલાસોર સ્ટુડિયોનું સરનામું અને સમય શું છે?",
    },
    {
      label: "03 // ગેલેરી",
      question: "વિલા અને ઇન્ટિરિયર ડિઝાઇન પ્રોજેક્ટ્સ બતાવો",
    },
    {
      label: "04 // વાસ્તુ અને ખર્ચ",
      question:
        "વાસ્તુ, બજેટ અને પ્રોજેક્ટ ટાઇમલાઇન કેવી રીતે નક્કી થાય છે?",
    },
  ],
};

function detectLanguage(text: string, fallback: LangCode): LangCode {
  if (/[\u0B00-\u0B7F]/.test(text)) return "or";
  if (/[\u0A80-\u0AFF]/.test(text)) return "gu";
  if (/[\u0900-\u097F]/.test(text)) return "hi";

  const lower = text.toLowerCase();
  const hinglishKeywords = [
    "kya",
    "kaise",
    "hai",
    "hain",
    "mujhe",
    "ghar",
    "banwana",
    "chahiye",
    "dikhao",
    "dikhaiye",
    "kharcha",
    "kitna",
    "kahan",
    "namaste",
    "batao",
    "bataiye",
  ];
  if (
    hinglishKeywords.some((w) => new RegExp(`\\b${w}\\b`, "i").test(lower))
  ) {
    return "hi";
  }

  return fallback;
}

function getInitialMessage(lang: LangCode): MessageItem {
  const greetings: Record<LangCode, string> = {
    en: "Namaste! I'm Aanya, your AuraLine AI Architectural Concierge. Ask me in English, Hinglish, Odia, or Gujarati—or switch to Voice Call to talk hands-free.",
    hi: "Namaste! Main Aanya hoon, AuraLine Studio ki AI Architectural Concierge. Aap mujhse English, Hinglish, Odia ya Gujarati mein baat kar sakte hain—ya Voice Call tab se seedha voice mein baat kar sakte hain.",
    or: "ନମସ୍କାର! ମୁଁ ଅନ୍ୟା, AuraLine Studio ର AI ଆର୍କିଟେକ୍ଚରାଲ୍ କନସିୟର୍ଜ। ଆପଣ ଓଡ଼ିଆ, English, Hinglish କିମ୍ବା Gujarati ରେ ପଚାରିପାରିବେ କିମ୍ବା Voice Call ରେ କଥା ହୋଇପାରିବେ।",
    gu: "નમસ્તે! હું અન્યા છું, AuraLine Studio ની AI આર્કિટેક્ચરલ કન્સિઅર્જ. તમે ગુજરાતી, English, Hinglish અથવા Odia માં વાત કરી શકો છો અથવા Voice Call માં બોલીને વાત કરી શકો છો.",
  };

  return {
    id: createUid(`welcome-${lang}`),
    sender: "ai",
    lang,
    text: greetings[lang],
    actionLabel: "Explore Expertise →",
    actionHref: "/expertise",
    followUps: [
      {
        label: "Explore Villas",
        prompt: "Show me villas, bungalows, and interior projects",
      },
      {
        label: "Balasore Studio",
        prompt:
          "Where is AuraLine studio in Balasore and what are the timings?",
      },
      {
        label: "Vastu & Cost",
        prompt: "How do Vastu, costing, and project timelines work?",
      },
    ],
  };
}

function generateMultilingualReply(
  input: string,
  history: MessageItem[],
  activeLang: LangCode
): {
  lang: LangCode;
  text: string;
  actionLabel?: string;
  actionHref?: string;
  whatsappBrief?: string;
  followUps?: FollowUpChip[];
} {
  const lang = detectLanguage(input, activeLang);
  const q = input.toLowerCase();
  const prevUserText = history
    .filter((m) => m.sender === "user")
    .slice(-2)
    .map((m) => m.text.toLowerCase())
    .join(" ");
  const combined = `${prevUserText} ${q}`;

  if (
    /\b(hello|hi|hey|namaste|namaskar|kem cho)\b/i.test(q) ||
    q.includes("ନମସ୍କାର") ||
    q.includes("નમસ્તે")
  ) {
    const map: Record<LangCode, string> = {
      en: "Namaste! Welcome to AuraLine Design Consultants. Would you like to explore our luxury villas, interior architecture, Balasore HQ, or estimate your plot space?",
      hi: "Namaste! AuraLine Design Consultants mein aapka swagat hai. Kya aap villas, interior design, Balasore studio location, ya plot area calculation dekhna chahenge?",
      or: "ନମସ୍କାର! AuraLine Design Consultants କୁ ସ୍ୱାଗତ। ଆପଣ ଭିଲା, ଇଣ୍ଟେରିୟର ଡିଜାଇନ୍, ବାଲେଶ୍ୱର ଷ୍ଟୁଡିଓ କିମ୍ବା ପ୍ଲଟ୍ ଏରିଆ ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛନ୍ତି କି?",
      gu: "નમસ્તે! AuraLine Design Consultants માં આપનું સ્વાગત છે. શું તમે વિલા, ઇન્ટિરિયર ડિઝાઇન, બાલાસોર સ્ટુડિયો અથવા પ્લોટ એરિયા વિશે જાણવા માંગો છો?",
    };
    return {
      lang,
      text: map[lang],
      actionLabel: "Open Gallery →",
      actionHref: "/gallery",
      followUps: [
        {
          label: "Our Services",
          prompt: "What architectural and interior services do you offer?",
        },
        {
          label: "Studio Timings",
          prompt:
            "Where is AuraLine studio in Balasore and what are the timings?",
        },
      ],
    };
  }

  if (
    /(cost|price|budget|estimate|sq|sqft|timeline|time|how long|kharcha|kitna|rate|ଖର୍ଚ୍ଚ|ବଜେଟ|ખર્ચ|બજેટ)/i.test(
      q
    )
  ) {
    const map: Record<LangCode, string> = {
      en: "Our consultancy and project roadmap depend on plot dimensions, number of floors, structural detailing, and finish tier (Essential, Signature, or Bespoke Luxury). Use our Plot Calc tab for instant built-up area calculations.",
      hi: "Project ka kharcha aur timeline plot size, floors (G+1/G+2), aur finish tier (Essential, Signature, ya Bespoke Luxury) par depend karta hai. Aap upar 'Plot Calc' tab se turant built-up area estimate kar sakte hain.",
      or: "ପ୍ରୋଜେକ୍ଟ ଖର୍ଚ୍ଚ ଓ ସମୟ ପ୍ଲଟ୍ ସାଇଜ୍, ଫ୍ଲୋର୍ ସଂଖ୍ୟା (G+1/G+2) ଏବଂ ଫିନିସ୍ କ୍ୱାଲିଟି ଉପରେ ନିର୍ଭର କରେ। ତୁରନ୍ତ ହିସାବ ପାଇଁ 'Plot Calc' ଟ୍ୟାବ୍ ବ୍ୟବହାର କରନ୍ତୁ।",
      gu: "પ્રોજેક્ટનો ખર્ચ અને સમય પ્લોટ સાઇઝ, માળ (G+1/G+2) અને ફિનિશ ટિયર પર આધાર રાખે છે. તરત અંદાજ માટે 'Plot Calc' ટેબનો ઉપયોગ કરો.",
    };
    return {
      lang,
      text: map[lang],
      actionLabel: "Book Consultation →",
      actionHref: "/#contact-form",
      whatsappBrief: `Hello AuraLine Concierge, I would like guidance on project scope, timeline, and consultancy for: ${input}`,
      followUps: [
        {
          label: "Vastu & Ventilation",
          prompt: "How does AuraLine handle Vastu and natural light?",
        },
        {
          label: "Book Site Visit",
          prompt:
            "Where is AuraLine studio in Balasore and what are the timings?",
        },
      ],
    };
  }

  if (
    /(vastu|ventilation|light|eco|sustain|ethic|vision|ବାସ୍ତୁ|વાસ્તુ)/i.test(q)
  ) {
    const map: Record<LangCode, string> = {
      en: "At AuraLine, we harmonize Vastu-conscious room zoning with natural daylight, cross-ventilation, and sustainable eco-friendly materials so every home feels timeless and serene.",
      hi: "AuraLine mein hum Vastu-aligned planning ke saath natural sunlight, cross-ventilation, aur eco-friendly luxury materials ka perfect balance banate hain.",
      or: "AuraLine ରେ ଆମେ ବାସ୍ତୁ-ଅନୁକୂଳ ପ୍ଲାନିଂ ସହିତ ପ୍ରାକୃତିକ ଆଲୋକ, ପବନ ଚଳାଚଳ ଓ ପରିବେଶ ଅନୁକୂଳ ସାମଗ୍ରୀକୁ ଗୁରୁତ୍ୱ ଦେଇଥାଉ।",
      gu: "AuraLine માં અમે વાસ્તુ-આધારિત પ્લાનિંગ સાથે કુદરતી પ્રકાશ, હવા-ઉજાસ અને ઇકો-ફ્રેન્ડલી લક્ઝરી મટિરિયલ્સનો સુંદર સમન્વય કરીએ છીએ.",
    };
    return {
      lang,
      text: map[lang],
      actionLabel: "Read Our Vision →",
      actionHref: "/vision",
      followUps: [
        {
          label: "View Villa Designs",
          prompt: "Show me villas, bungalows, and interior projects",
        },
        {
          label: "Start Project Brief",
          prompt: "How do I start a new architectural project with AuraLine?",
        },
      ],
    };
  }

  if (
    /(location|address|balasore|where|hour|timing|visit|map|kahan|ବାଲେଶ୍ୱର|ଠିକଣା|બાલાસોર|સરનામું)/i.test(
      q
    )
  ) {
    const map: Record<LangCode, string> = {
      en: "Our studio HQ is at Sahadevkhunta, Mallik Colony, Balasore, Odisha 756001. We are open Monday–Saturday from 09:30 AM to 06:30 PM (Sunday by appointment).",
      hi: "Hamara studio Sahadevkhunta, Mallik Colony, Balasore, Odisha 756001 mein hai. Studio Monday se Saturday, subah 09:30 AM se shaam 06:30 PM tak khula rehta hai.",
      or: "ଆମର ଷ୍ଟୁଡିଓ ସହଦେବଖୁଣ୍ଟା, ମଲ୍ଲିକ କଲୋନୀ, ବାଲେଶ୍ୱର, ଓଡ଼ିଶା ୭୫୬୦୦୧ ରେ ଅବସ୍ଥିତ। ସୋମବାର ରୁ ଶନିବାର ସକାଳ ୦୯:୩୦ ରୁ ସନ୍ଧ୍ୟା ୦୬:୩୦ ପର୍ଯ୍ୟନ୍ତ ଖୋଲା ରହେ।",
      gu: "અમારો સ્ટુડિયો સહદેવખુંટા, મલ્લિક કોલોની, બાલાસોર, ઓડિશા 756001 ખાતે આવેલો છે. સોમવારથી શનિવાર સવારે 09:30 થી સાંજે 06:30 સુધી ખુલ્લો રહે છે.",
    };
    return {
      lang,
      text: map[lang],
      actionLabel: "View Studio Map →",
      actionHref: "/locations",
      whatsappBrief:
        "Hello AuraLine Concierge, I would like to schedule a visit to the Balasore studio.",
      followUps: [
        {
          label: "Our Expertise",
          prompt: "What architectural and interior services do you offer?",
        },
        {
          label: "Contact Inquiry",
          prompt: "How do I book a consultation?",
        },
      ],
    };
  }

  if (
    /(gallery|villa|bunglow|bungalow|commercial|religious|photo|portfolio|ghar|dikhao|dikhaiye|ଗ୍ୟାଲେରୀ|ଭିଲା|ગેલેરી|વિલા)/i.test(
      q
    )
  ) {
    const suggestedHref = q.includes("commercial")
      ? "/gallery?category=COMMERCIAL+BUILDING"
      : q.includes("interior")
      ? "/gallery?category=INTERIOR+DESIGN"
      : q.includes("religious")
      ? "/gallery?category=RELIGIOUS+BUILDING"
      : q.includes("villa") || q.includes("bunglow") || q.includes("bungalow")
      ? "/gallery?category=BUNGLOWS+%26+VILLAS"
      : "/gallery";

    const map: Record<LangCode, string> = {
      en: "Explore our curated portfolio across Bunglows & Villas, Interior Design, Commercial Architecture, and Religious Buildings with category filters and fullscreen inspection.",
      hi: "Aap hamari Gallery mein Bunglows & Villas, Interior Design, Commercial Building, aur Religious Building ke curated projects fullscreen mein dekh sakte hain.",
      or: "ଆପଣ ଆମ ଗ୍ୟାଲେରୀରେ ବଙ୍ଗଳା ଓ ଭିଲା, ଇଣ୍ଟେରିୟର ଡିଜାଇନ୍, କମର୍ସିଆଲ୍ ବିଲ୍ଡିଂ ଏବଂ ଧାର୍ମିକ ସ୍ଥାପତ୍ୟର ପ୍ରୋଜେକ୍ଟଗୁଡ଼ିକ ଦେଖିପାରିବେ।",
      gu: "તમે અમારી ગેલેરીમાં બંગલા અને વિલા, ઇન્ટિરિયર ડિઝાઇન, કોમર્શિયલ બિલ્ડિંગ અને ધાર્મિક સ્થાપત્યના પ્રોજેક્ટ્સ જોઈ શકો છો.",
    };
    return {
      lang,
      text: map[lang],
      actionLabel: "Open Gallery →",
      actionHref: suggestedHref,
      followUps: [
        {
          label: "Cost & Timeline",
          prompt: "How do Vastu, costing, and project timelines work?",
        },
        {
          label: "Consultancy Services",
          prompt: "What architectural and interior services do you offer?",
        },
      ],
    };
  }

  if (/(career|job|hire|intern|resume|କ୍ୟାରିୟର|નોકરી)/i.test(q)) {
    const map: Record<LangCode, string> = {
      en: "AuraLine Studio welcomes passionate Architectural Designers, Interior Spatial Stylists, and 3D Visualization Artists. Check active openings on our Careers page.",
      hi: "AuraLine Studio mein Architectural Designers, Interior Stylists, aur 3D Visualization Artists ke liye openings hain. Aap Careers page par apply kar sakte hain.",
      or: "AuraLine Studio ରେ ଆର୍କିଟେକ୍ଚରାଲ୍ ଡିଜାଇନର୍, ଇଣ୍ଟେରିୟର ଷ୍ଟାଇଲିଷ୍ଟ ଓ 3D ଭିଜୁଆଲାଇଜର୍ ପଦବୀ ପାଇଁ ଆବେଦନ କରିପାରିବେ।",
      gu: "AuraLine Studio માં આર્કિટેક્ચરલ ડિઝાઇનર્સ, ઇન્ટિરિયર સ્ટાઇલિસ્ટ્સ અને 3D વિઝ્યુલાઇઝર્સ માટે તકો ઉપલબ્ધ છે.",
    };
    return {
      lang,
      text: map[lang],
      actionLabel: "Explore Careers →",
      actionHref: "/careers",
      followUps: [
        { label: "About Studio", prompt: "Read about AuraLine's vision and ethics" },
      ],
    };
  }

  if (
    /(service|expertise|architect|interior|landscape|କାମ|ସେବା|સેવા)/i.test(
      combined
    )
  ) {
    const map: Record<LangCode, string> = {
      en: "AuraLine provides end-to-end consultancy across 01 Residential Architecture (Villas & Bungalows), 02 Commercial Masterplanning, 03 Interior Architecture & Styling, and 04 Landscape Design.",
      hi: "AuraLine chaar mukhya fields mein kaam karta hai: 01 Residential Architecture (Villas & Bungalows), 02 Commercial Masterplanning, 03 Interior Architecture & Consultancy, aur 04 Landscape Architecture.",
      or: "AuraLine ଚାରୋଟି ମୁଖ୍ୟ କ୍ଷେତ୍ରରେ ସେବା ଯୋଗାଏ: ୦୧ ରେସିଡେନ୍ସିଆଲ୍ ଆର୍କିଟେକ୍ଚର, ୦୨ କମର୍ସିଆଲ୍ ମାଷ୍ଟରପ୍ଲାନିଂ, ୦୩ ଇଣ୍ଟେରିୟର ଆର୍କିଟେକ୍ଚର ଏବଂ ୦୪ ଲ୍ୟାଣ୍ଡସ୍କେପ୍ ଡିଜାଇନ୍।",
      gu: "AuraLine ચાર મુખ્ય ક્ષેત્રોમાં નિષ્ણાત સેવા આપે છે: 01 રેસિડેન્શિયલ આર્કિટેક્ચર, 02 કોમર્શિયલ માસ્ટરપ્લાનિંગ, 03 ઇન્ટિરિયર આર્કિટેક્ચર અને 04 લેન્ડસ્કેપ ડિઝાઇન.",
    };
    return {
      lang,
      text: map[lang],
      actionLabel: "Explore Expertise →",
      actionHref: "/expertise",
      whatsappBrief: `Hello AuraLine Concierge, I want to discuss your architectural & interior services regarding: ${input}`,
      followUps: [
        {
          label: "See Gallery",
          prompt: "Show me villas, bungalows, and interior projects",
        },
        {
          label: "Vastu & Cost",
          prompt: "How do Vastu, costing, and project timelines work?",
        },
      ],
    };
  }

  const fallbackMap: Record<LangCode, string> = {
    en: `I've noted your request regarding "${input}". You can explore our portfolio, calculate your plot's built-up potential in Plot Calc, or connect directly with our Balasore studio.`,
    hi: `Aapke sawaal "${input}" ke liye main aapki madad kar sakti hoon. Aap upar 'Plot Calc' se area check kar sakte hain, 'Brief Matrix' se apna plan bana sakte hain, ya seedha WhatsApp par jud sakte hain.`,
    or: `ଆପଣଙ୍କ ପ୍ରଶ୍ନ "${input}" ପାଇଁ ମୁଁ ସାହାଯ୍ୟ କରିପାରିବି। ଆପଣ 'Plot Calc' କିମ୍ବା 'Brief Matrix' ବ୍ୟବହାର କରିପାରିବେ କିମ୍ବା ସିଧାସଳଖ WhatsApp ରେ ଯୋଗାଯୋଗ କରିପାରିବେ।`,
    gu: `તમારા પ્રશ્ન "${input}" માટે હું મદદ કરી શકું છું. તમે 'Plot Calc' અથવા 'Brief Matrix' નો ઉપયોગ કરી શકો છો અથવા સીધા WhatsApp પર જોડાઈ શકો છો.`,
  };

  return {
    lang,
    text: fallbackMap[lang],
    actionLabel: "Book Consultation →",
    actionHref: "/#contact-form",
    whatsappBrief: `Hello AuraLine Concierge, I need assistance with: ${input}`,
    followUps: [
      {
        label: "Services",
        prompt: "What architectural and interior services do you offer?",
      },
      {
        label: "Balasore HQ",
        prompt:
          "Where is AuraLine studio in Balasore and what are the timings?",
      },
    ],
  };
}

export default function AuraLineAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "chat" | "voice" | "estimator" | "brief"
  >("chat");
  const [lang, setLang] = useState<LangCode>("en");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [lastSpokenTranscript, setLastSpokenTranscript] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<MessageItem[]>(() => [
    getInitialMessage("en"),
  ]);

  const [plotInput, setPlotInput] = useState("2400");
  const [plotUnit, setPlotUnit] = useState<"sqft" | "guntha" | "decimal">(
    "sqft"
  );
  const [floors, setFloors] = useState<"G" | "G+1" | "G+2" | "G+3">("G+1");
  const [finishTier, setFinishTier] = useState<
    "Essential" | "Signature" | "Bespoke Luxury"
  >("Signature");

  const [brief, setBrief] = useState({
    name: "",
    projectType: "Bunglows & Villas",
    areaOrBudget: "",
    cityAndNotes: "",
  });

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const activeRecognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, activeTab]);

  useEffect(() => {
    if (
      !isOpen &&
      typeof window !== "undefined" &&
      "speechSynthesis" in window
    ) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      activeRecognitionRef.current?.stop();
      setIsListening(false);
    }
  }, [isOpen]);

  const speakFemaleVoice = (text: string, messageLang: LangCode) => {
    if (
      !voiceEnabled ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);

      const targetLangCode =
        messageLang === "hi"
          ? "hi-IN"
          : messageLang === "or"
          ? "or-IN"
          : messageLang === "gu"
          ? "gu-IN"
          : "en-IN";

      utterance.lang = targetLangCode;
      utterance.pitch = 1.14;
      utterance.rate = 0.98;

      const voices = window.speechSynthesis.getVoices();
      const preferredFemaleNames = [
        "neerja",
        "heera",
        "priya",
        "lekha",
        "veena",
        "zira",
        "samantha",
        "victoria",
        "karen",
        "female",
        "woman",
        "google हिन्दी",
        "google uk english female",
      ];

      const matchingLangVoices = voices.filter((v) =>
        v.lang.toLowerCase().startsWith(targetLangCode.slice(0, 2))
      );
      const pool = matchingLangVoices.length > 0 ? matchingLangVoices : voices;

      const femaleVoice =
        pool.find((v) =>
          preferredFemaleNames.some((name) =>
            v.name.toLowerCase().includes(name)
          )
        ) || pool[0];

      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  const handleLanguageChange = (newLang: LangCode) => {
    setLang(newLang);
    const welcome = getInitialMessage(newLang);
    setMessages((prev) => [...prev, welcome]);
    if (voiceEnabled) {
      speakFemaleVoice(welcome.text, newLang);
    }
  };

  const processUserQuery = (
    textToSend: string,
    autoSpeakReply: boolean,
    returnToChatTab: boolean
  ) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    if (returnToChatTab) {
      setActiveTab("chat");
    }

    const detected = detectLanguage(trimmed, lang);
    setLang(detected);

    const userMsg: MessageItem = {
      id: createUid("user"),
      sender: "user",
      lang: detected,
      text: trimmed,
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateMultilingualReply(
        trimmed,
        updatedHistory,
        detected
      );
      const aiMsg: MessageItem = {
        id: createUid("ai"),
        sender: "ai",
        lang: reply.lang,
        text: reply.text,
        actionLabel: reply.actionLabel,
        actionHref: reply.actionHref,
        whatsappBrief: reply.whatsappBrief,
        followUps: reply.followUps,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);

      if (autoSpeakReply || voiceEnabled) {
        speakFemaleVoice(reply.text, reply.lang);
      }
    }, 450);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    processUserQuery(inputValue, voiceEnabled, true);
  };

  // Dedicated Voice Call / Voice Conversation Button Handler
  const handleVoiceConversationToggle = (stayInVoiceMode: boolean) => {
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) return;

    if (isListening) {
      activeRecognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    const recognition = new SpeechRec();
    activeRecognitionRef.current = recognition;
    const activeSpeechLang =
      LANG_OPTIONS.find((l) => l.code === lang)?.speechLang || "en-IN";
    recognition.lang = activeSpeechLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListening(true);
    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      const spoken = event.results?.[0]?.[0]?.transcript;
      if (spoken) {
        setLastSpokenTranscript(spoken);
        if (stayInVoiceMode) {
          processUserQuery(spoken, true, false);
        } else {
          setInputValue((prev) => (prev ? `${prev} ${spoken}` : spoken));
        }
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const handleRunEstimator = (e: FormEvent) => {
    e.preventDefault();
    const numericVal = Math.max(100, parseFloat(plotInput) || 2400);
    const plotSqFt =
      plotUnit === "guntha"
        ? Math.round(numericVal * 1089)
        : plotUnit === "decimal"
        ? Math.round(numericVal * 435.6)
        : Math.round(numericVal);

    const floorMultiplier =
      floors === "G"
        ? 1
        : floors === "G+1"
        ? 1.9
        : floors === "G+2"
        ? 2.75
        : 3.55;

    const approxBuiltUp = Math.round(plotSqFt * 0.65 * floorMultiplier);

    const zoningTip =
      floors === "G"
        ? "Single-level courtyard layout with generous garden setback and natural skylights."
        : floors === "G+1"
        ? "Double-height living volume, ground floor elders/guest suite + Vastu NE/SE zoning, private upper family lounge."
        : "Multi-level vertical zoning with private lift/stair core, terrace garden deck, and cross-ventilated bedrooms.";

    const checklist =
      "Consultation Checklist: 1) Site Dimension & Road-Facing Sketch  2) Soil & Setback Check  3) Room & Vastu Preferences  4) Finish Tier Selection.";

    const reportText = [
      `PLOT & SPACE ESTIMATE (${finishTier.toUpperCase()} TIER)`,
      `• Plot Area: ${numericVal} ${plotUnit.toUpperCase()} (~${plotSqFt.toLocaleString()} sq.ft)`,
      `• Configuration: ${floors} | Est. Built-Up: ~${approxBuiltUp.toLocaleString()} sq.ft`,
      `• Spatial Zoning: ${zoningTip}`,
      `• ${checklist}`,
    ].join("\n");

    const whatsappSummary = `Hello AuraLine Concierge, here is my Plot & Space Estimate:\n• Plot: ${numericVal} ${plotUnit} (~${plotSqFt} sq.ft)\n• Floors: ${floors}\n• Finish Tier: ${finishTier}\n• Est. Built-Up: ~${approxBuiltUp} sq.ft`;

    setActiveTab("chat");

    const userMsg: MessageItem = {
      id: createUid("est-user"),
      sender: "user",
      lang,
      text: `Estimate Plot: ${numericVal} ${plotUnit} • ${floors} • ${finishTier}`,
    };

    const aiMsg: MessageItem = {
      id: createUid("est-ai"),
      sender: "ai",
      lang,
      text: reportText,
      actionLabel: "Book Design Review →",
      actionHref: "/#contact-form",
      whatsappBrief: whatsappSummary,
      downloadableBrief: reportText,
      followUps: [
        {
          label: "Vastu Details",
          prompt: "How does AuraLine handle Vastu and natural light?",
        },
        {
          label: "Studio Visit",
          prompt:
            "Where is AuraLine studio in Balasore and what are the timings?",
        },
      ],
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    speakFemaleVoice(
      `For your ${numericVal} ${plotUnit} plot with ${floors} configuration in ${finishTier} tier, the estimated built-up area is approximately ${approxBuiltUp} square feet.`,
      lang
    );
  };

  const handleBriefSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      "AURALINE DESIGN CONSULTANTS — PROJECT BRIEF",
      "-------------------------------------------",
      brief.name.trim() ? `Client Name: ${brief.name.trim()}` : null,
      `Discipline: ${brief.projectType}`,
      brief.areaOrBudget.trim()
        ? `Plot / Area / Budget: ${brief.areaOrBudget.trim()}`
        : null,
      brief.cityAndNotes.trim()
        ? `City & Notes: ${brief.cityAndNotes.trim()}`
        : null,
      `Generated via Aanya (AuraLine AI Concierge)`,
    ].filter(Boolean);

    const summaryText = lines.join("\n");
    setActiveTab("chat");

    const userMsg: MessageItem = {
      id: createUid("brief-user"),
      sender: "user",
      lang,
      text: `Project Brief: ${brief.projectType}${
        brief.areaOrBudget ? ` (${brief.areaOrBudget})` : ""
      }`,
    };

    const aiMsg: MessageItem = {
      id: createUid("brief-ai"),
      sender: "ai",
      lang,
      text: summaryText,
      actionLabel: "Open Inquiry Form →",
      actionHref: "/#contact-form",
      whatsappBrief: summaryText,
      downloadableBrief: summaryText,
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    speakFemaleVoice(
      "Your AuraLine project brief is ready. You can copy it, download the text file, or send it directly to our WhatsApp Concierge.",
      lang
    );
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadTxt = (content: string) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AuraLine-Project-Brief.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const openWhatsApp = (text: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const latestAiMessage = [...messages]
    .reverse()
    .find((m) => m.sender === "ai");

  return (
    <>
      {/* 1. AI DRAWER — STRICTLY BETWEEN NAVBAR (top-24) AND FLOATING BUTTONS (bottom-36) */}
      {isOpen && (
        <div className="fixed top-24 right-5 bottom-36 z-40 flex w-[335px] flex-col overflow-hidden border border-[#C8A97E]/55 bg-[#060609]/95 text-white shadow-[0_32px_100px_rgba(0,0,0,0.98),0_0_45px_rgba(200,169,126,0.16)] backdrop-blur-2xl transition-all duration-300 sm:top-24 sm:right-7 sm:bottom-40 sm:w-[400px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(200,169,126,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,169,126,0.45) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <span className="pointer-events-none absolute top-0 left-0 z-20 h-2.5 w-2.5 border-t-2 border-l-2 border-[#E6CFAF]" />
          <span className="pointer-events-none absolute top-0 right-0 z-20 h-2.5 w-2.5 border-t-2 border-r-2 border-[#E6CFAF]" />
          <span className="pointer-events-none absolute bottom-0 left-0 z-20 h-2.5 w-2.5 border-b-2 border-l-2 border-[#E6CFAF]" />
          <span className="pointer-events-none absolute right-0 bottom-0 z-20 h-2.5 w-2.5 border-r-2 border-b-2 border-[#E6CFAF]" />
          <span className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#E6CFAF] to-transparent" />

          {/* Language Switcher + Voice Status Strip */}
          <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-black/90 px-3 py-1.5">
            <div className="flex items-center gap-1">
              {LANG_OPTIONS.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleLanguageChange(item.code)}
                  className={`px-1.5 py-0.5 text-[8.5px] font-medium tracking-wider transition ${
                    lang === item.code
                      ? "border border-[#E6CFAF]/70 bg-[#C8A97E]/25 text-[#E6CFAF]"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-[8px] font-medium uppercase tracking-[0.18em] text-emerald-400">
              {isSpeaking ? (
                <span className="flex items-center gap-1 text-[#E6CFAF]">
                  <span className="inline-block h-2 w-0.5 animate-pulse bg-[#E6CFAF]" />
                  <span className="inline-block h-3 w-0.5 animate-bounce bg-[#E6CFAF]" />
                  <span className="inline-block h-2 w-0.5 animate-pulse bg-[#E6CFAF]" />
                  SPEAKING
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  AANYA ONLINE
                </span>
              )}
            </div>
          </div>

          {/* Main Header + Cross Close Button */}
          <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#17130d] via-[#0a0a0f] to-[#16120c] px-3.5 py-2">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#E6CFAF]/80 bg-black shadow-[0_0_20px_rgba(200,169,126,0.3)]">
                <span className="absolute -inset-0.5 animate-spin rounded-full border border-dashed border-[#C8A97E]/50 [animation-duration:10s]" />
                <svg
                  width="18"
                  height="10"
                  viewBox="0 0 260 130"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="relative z-10"
                >
                  <path
                    d="M102 68C102 89 85 106 64 106C43 106 26 89 26 68C26 47 43 30 64 30C77 30 88.5 36.5 95.5 46.5L145 104"
                    stroke="#E6CFAF"
                    strokeWidth="18"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M128 44L144 28L206 104H238"
                    stroke="#E6CFAF"
                    strokeWidth="18"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div>
                <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                  Aanya <span className="text-[#E6CFAF]">• AuraLine AI</span>
                </h3>
                <p className="text-[8.5px] font-light tracking-wider text-neutral-400">
                  Multilingual &amp; Voice Concierge
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const next = !voiceEnabled;
                  setVoiceEnabled(next);
                  if (!next && "speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                    setIsSpeaking(false);
                  }
                }}
                title={voiceEnabled ? "Mute Aanya Voice" : "Enable Aanya Voice"}
                aria-label={
                  voiceEnabled ? "Mute Aanya Voice" : "Enable Aanya Voice"
                }
                className={`flex h-7 w-7 items-center justify-center border text-xs transition ${
                  voiceEnabled
                    ? "border-[#C8A97E]/50 bg-[#C8A97E]/15 text-[#E6CFAF]"
                    : "border-white/15 bg-white/[0.04] text-neutral-400"
                }`}
              >
                {voiceEnabled ? "🔊" : "🔇"}
              </button>

              <button
                type="button"
                onClick={() => setMessages([getInitialMessage(lang)])}
                title="Reset Chat"
                aria-label="Reset Chat"
                className="flex h-7 w-7 items-center justify-center border border-white/15 bg-white/[0.04] text-xs text-neutral-300 transition hover:border-[#E6CFAF] hover:text-[#E6CFAF]"
              >
                ↺
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close AI Assistant"
                aria-label="Close AI Assistant"
                className="flex h-7 w-7 items-center justify-center border border-[#C8A97E]/55 bg-[#C8A97E]/15 text-xs font-semibold text-[#E6CFAF] transition hover:border-[#E6CFAF] hover:bg-[#E6CFAF] hover:text-neutral-950"
              >
                ✕
              </button>
            </div>
          </div>

          {/* 4-Tab Mode Switcher: AI Chat | Voice Call | Plot Calc | Brief Matrix */}
          <div className="relative z-10 grid shrink-0 grid-cols-4 border-b border-white/10 bg-[#050508] text-[8px] font-semibold uppercase tracking-[0.14em]">
            <button
              type="button"
              onClick={() => setActiveTab("chat")}
              className={`py-2 transition-all ${
                activeTab === "chat"
                  ? "border-b-2 border-[#E6CFAF] bg-gradient-to-t from-[#C8A97E]/20 to-transparent text-[#E6CFAF]"
                  : "text-neutral-500 hover:text-neutral-200"
              }`}
            >
              AI Chat
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("voice")}
              className={`py-2 transition-all ${
                activeTab === "voice"
                  ? "border-b-2 border-emerald-400 bg-gradient-to-t from-emerald-500/20 to-transparent text-emerald-300"
                  : "text-neutral-500 hover:text-neutral-200"
              }`}
            >
              Voice Call
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("estimator")}
              className={`py-2 transition-all ${
                activeTab === "estimator"
                  ? "border-b-2 border-[#E6CFAF] bg-gradient-to-t from-[#C8A97E]/20 to-transparent text-[#E6CFAF]"
                  : "text-neutral-500 hover:text-neutral-200"
              }`}
            >
              Plot Calc
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("brief")}
              className={`py-2 transition-all ${
                activeTab === "brief"
                  ? "border-b-2 border-[#E6CFAF] bg-gradient-to-t from-[#C8A97E]/20 to-transparent text-[#E6CFAF]"
                  : "text-neutral-500 hover:text-neutral-200"
              }`}
            >
              Brief Matrix
            </button>
          </div>

          {/* TAB 1: NEURAL MULTILINGUAL CHAT */}
          {activeTab === "chat" && (
            <>
              <div className="relative z-10 flex shrink-0 flex-wrap gap-1 border-b border-white/[0.08] bg-[#07070b]/90 px-3 py-1.5">
                {QUICK_PROMPTS_BY_LANG[lang].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => processUserQuery(chip.question, voiceEnabled, true)}
                    className="border border-white/12 bg-[#0d0d14] px-2 py-0.5 text-[8px] font-medium uppercase tracking-[0.12em] text-neutral-300 transition hover:border-[#E6CFAF] hover:bg-[#C8A97E]/15 hover:text-[#E6CFAF]"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <div className="relative z-10 min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3.5 py-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="mb-0.5 flex items-center gap-2 text-[7.5px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                      <span>
                        {msg.sender === "user"
                          ? "CLIENT"
                          : "AANYA // AURALINE AI"}
                      </span>
                      {msg.sender === "ai" && (
                        <button
                          type="button"
                          onClick={() => speakFemaleVoice(msg.text, msg.lang)}
                          className="text-[#C8A97E] hover:text-[#E6CFAF]"
                          title="Listen to Aanya"
                        >
                          ▶ Listen
                        </button>
                      )}
                    </div>

                    <div
                      className={`max-w-[94%] px-3 py-2 text-xs font-light leading-relaxed ${
                        msg.sender === "user"
                          ? "border border-[#C8A97E]/60 bg-gradient-to-br from-[#C8A97E]/25 to-[#C8A97E]/10 text-white"
                          : "border-l-2 border-l-[#E6CFAF] border-t border-r border-b border-white/12 bg-[#0d0d14]/95 text-neutral-200"
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.text}</p>

                      {msg.sender === "ai" && (
                        <>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            {msg.actionLabel && msg.actionHref && (
                              <Link
                                href={msg.actionHref}
                                onClick={() => setIsOpen(false)}
                                className="inline-block border border-[#C8A97E]/55 bg-black/70 px-2.5 py-1 text-[8.5px] font-medium uppercase tracking-[0.16em] text-[#E6CFAF] transition hover:border-[#E6CFAF] hover:bg-[#C8A97E] hover:text-neutral-950"
                              >
                                {msg.actionLabel}
                              </Link>
                            )}

                            <button
                              type="button"
                              onClick={() => handleCopyText(msg.text, msg.id)}
                              className="inline-block border border-white/15 bg-white/[0.04] px-2 py-1 text-[8.5px] font-medium uppercase tracking-[0.15em] text-neutral-300 transition hover:border-[#E6CFAF] hover:text-[#E6CFAF]"
                            >
                              {copiedId === msg.id ? "✓ Copied" : "Copy"}
                            </button>

                            {msg.downloadableBrief && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleDownloadTxt(msg.downloadableBrief!)
                                }
                                className="inline-block border border-white/15 bg-white/[0.04] px-2 py-1 text-[8.5px] font-medium uppercase tracking-[0.15em] text-neutral-300 transition hover:border-[#E6CFAF] hover:text-[#E6CFAF]"
                              >
                                ↓ .TXT
                              </button>
                            )}

                            {msg.whatsappBrief && (
                              <button
                                type="button"
                                onClick={() => openWhatsApp(msg.whatsappBrief!)}
                                className="inline-block border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-1 text-[8.5px] font-medium uppercase tracking-[0.16em] text-emerald-300 transition hover:bg-emerald-400 hover:text-neutral-950"
                              >
                                WhatsApp →
                              </button>
                            )}
                          </div>

                          {msg.followUps && msg.followUps.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1 border-t border-white/[0.07] pt-1.5">
                              {msg.followUps.map((fu) => (
                                <button
                                  key={fu.label}
                                  type="button"
                                  onClick={() =>
                                    processUserQuery(
                                      fu.prompt,
                                      voiceEnabled,
                                      true
                                    )
                                  }
                                  className="border border-[#C8A97E]/30 bg-black/50 px-2 py-0.5 text-[8px] uppercase tracking-[0.14em] text-[#E6CFAF]/90 transition hover:border-[#E6CFAF] hover:bg-[#C8A97E]/20"
                                >
                                  + {fu.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex w-fit items-center gap-2 border border-[#C8A97E]/30 bg-[#0d0d14] px-3 py-2">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#C8A97E]">
                      Aanya Thinking
                    </span>
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E6CFAF] [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E6CFAF] [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E6CFAF]" />
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              <form
                onSubmit={handleFormSubmit}
                className="relative z-10 flex shrink-0 items-center gap-2 border-t border-white/10 bg-[#050508] p-2.5"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask in English, Hinglish, ଓଡ଼ିଆ, ગુજરાતી..."
                  className="flex-1 border border-white/15 bg-[#0b0b11] px-3 py-1.5 text-xs font-light text-white placeholder-neutral-500 transition focus:border-[#E6CFAF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleVoiceConversationToggle(false)}
                  title="Voice Dictation"
                  aria-label="Voice Dictation"
                  className={`border px-2.5 py-1.5 text-xs transition ${
                    isListening
                      ? "animate-pulse border-emerald-400 bg-emerald-500/20 text-emerald-300"
                      : "border-white/15 bg-[#0b0b11] text-neutral-300 hover:border-[#E6CFAF] hover:text-[#E6CFAF]"
                  }`}
                >
                  {isListening ? "◉" : "🎙"}
                </button>
                <button
                  type="submit"
                  className="border border-[#E6CFAF] bg-gradient-to-r from-[#C8A97E] to-[#E6CFAF] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-950 transition hover:brightness-110"
                >
                  Ask
                </button>
              </form>
            </>
          )}

          {/* TAB 2: DEDICATED VOICE CONVERSATION MODE WITH SEPARATE TALK BUTTON */}
          {activeTab === "voice" && (
            <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-between overflow-y-auto px-4 py-4 text-center">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#C8A97E]">
                  Live Voice Conversation With Aanya
                </p>
                <p className="mt-1 text-[11px] font-light text-neutral-300">
                  Tap the voice button below, speak naturally, and Aanya will
                  answer in her voice.
                </p>
              </div>

              {/* Dedicated Separate Voice Talk Button */}
              <div className="my-3 flex flex-col items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleVoiceConversationToggle(true)}
                  className={`relative flex h-20 w-20 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    isListening
                      ? "scale-105 border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-[0_0_35px_rgba(52,211,153,0.45)]"
                      : isSpeaking
                      ? "border-[#E6CFAF] bg-[#C8A97E]/25 text-[#E6CFAF] shadow-[0_0_35px_rgba(230,207,175,0.45)]"
                      : "border-[#E6CFAF]/80 bg-[radial-gradient(circle_at_30%_25%,#292116_0%,#09090d_75%)] text-[#E6CFAF] shadow-[0_0_28px_rgba(200,169,126,0.3)] hover:scale-105 hover:border-white"
                  }`}
                >
                  {isListening && (
                    <span className="pointer-events-none absolute -inset-2 animate-ping rounded-full border border-emerald-400/60" />
                  )}
                  <span className="text-2xl">
                    {isListening ? "⏹" : isSpeaking ? "🔊" : "🎙"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleVoiceConversationToggle(true)}
                  className="border border-[#E6CFAF]/70 bg-[#C8A97E]/15 px-4 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#E6CFAF] transition hover:bg-[#E6CFAF] hover:text-neutral-950"
                >
                  {isListening
                    ? "Listening... Tap to Stop"
                    : isSpeaking
                    ? "Aanya Speaking... Tap to Talk"
                    : "Talk to Aanya in Voice"}
                </button>
              </div>

              {/* Live Spoken & Aanya Response Preview */}
              <div className="w-full space-y-2 border-t border-white/10 pt-2.5 text-left">
                {lastSpokenTranscript && (
                  <p className="border border-white/10 bg-black/50 px-2.5 py-1.5 text-[10px] text-neutral-300">
                    <span className="uppercase tracking-wider text-[#C8A97E]">
                      You said:{" "}
                    </span>
                    {lastSpokenTranscript}
                  </p>
                )}

                {latestAiMessage && (
                  <div className="border-l-2 border-l-[#E6CFAF] bg-[#0d0d14] px-2.5 py-2 text-[11px] font-light leading-relaxed text-neutral-200">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#C8A97E]">
                        Aanya&apos;s Reply
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          speakFemaleVoice(
                            latestAiMessage.text,
                            latestAiMessage.lang
                          )
                        }
                        className="text-[9px] text-[#E6CFAF] hover:underline"
                      >
                        ▶ Replay Voice
                      </button>
                    </div>
                    <p className="line-clamp-3">{latestAiMessage.text}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: SMART PLOT & SPACE ESTIMATOR */}
          {activeTab === "estimator" && (
            <form
              onSubmit={handleRunEstimator}
              className="relative z-10 min-h-0 flex-1 space-y-2.5 overflow-y-auto p-3.5"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#E6CFAF]">
                Smart Plot &amp; Space Estimator
              </p>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  min={1}
                  step="any"
                  value={plotInput}
                  onChange={(e) => setPlotInput(e.target.value)}
                  placeholder="2400"
                  aria-label="Plot Size"
                  className="col-span-2 border border-white/15 bg-[#0b0b11] px-3 py-1.5 text-xs font-light text-white focus:border-[#E6CFAF] focus:outline-none"
                />
                <select
                  value={plotUnit}
                  onChange={(e) =>
                    setPlotUnit(e.target.value as "sqft" | "guntha" | "decimal")
                  }
                  aria-label="Plot Unit"
                  className="border border-white/15 bg-[#0b0b11] px-2 py-1.5 text-xs font-light text-neutral-200 focus:border-[#E6CFAF] focus:outline-none"
                >
                  <option value="sqft">sq.ft</option>
                  <option value="guntha">Guntha</option>
                  <option value="decimal">Decimal</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[9px] uppercase tracking-[0.2em] text-neutral-400">
                  Floors Configuration
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(["G", "G+1", "G+2", "G+3"] as const).map((fl) => (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setFloors(fl)}
                      className={`border py-1.5 text-[10px] font-medium tracking-wider transition ${
                        floors === fl
                          ? "border-[#E6CFAF] bg-[#C8A97E]/25 text-[#E6CFAF]"
                          : "border-white/15 bg-[#0b0b11] text-neutral-400 hover:text-white"
                      }`}
                    >
                      {fl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[9px] uppercase tracking-[0.2em] text-neutral-400">
                  Architectural Finish Tier
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["Essential", "Signature", "Bespoke Luxury"] as const).map(
                    (tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setFinishTier(tier)}
                        className={`border px-1.5 py-1.5 text-[9px] font-medium tracking-wider transition ${
                          finishTier === tier
                            ? "border-[#E6CFAF] bg-[#C8A97E]/25 text-[#E6CFAF]"
                            : "border-white/15 bg-[#0b0b11] text-neutral-400 hover:text-white"
                        }`}
                      >
                        {tier}
                      </button>
                    )
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full border border-[#E6CFAF] bg-gradient-to-r from-[#C8A97E] to-[#E6CFAF] py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-950 transition hover:brightness-110"
              >
                Calculate Space &amp; Zoning →
              </button>
            </form>
          )}

          {/* TAB 4: BRIEF MATRIX */}
          {activeTab === "brief" && (
            <form
              onSubmit={handleBriefSubmit}
              className="relative z-10 min-h-0 flex-1 space-y-2.5 overflow-y-auto p-3.5"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#E6CFAF]">
                Compile Studio Brief (Copy / .TXT / WhatsApp)
              </p>

              <input
                type="text"
                placeholder="Your Name"
                value={brief.name}
                onChange={(e) => setBrief({ ...brief, name: e.target.value })}
                className="w-full border border-white/15 bg-[#0b0b11] px-3 py-1.5 text-xs font-light text-white placeholder-neutral-500 focus:border-[#E6CFAF] focus:outline-none"
              />

              <select
                value={brief.projectType}
                onChange={(e) =>
                  setBrief({ ...brief, projectType: e.target.value })
                }
                aria-label="Project Discipline"
                className="w-full border border-white/15 bg-[#0b0b11] px-3 py-1.5 text-xs font-light text-neutral-200 focus:border-[#E6CFAF] focus:outline-none"
              >
                <option value="Bunglows & Villas">Bunglows &amp; Villas</option>
                <option value="Commercial Masterplanning">
                  Commercial Masterplanning
                </option>
                <option value="Interior Architecture & Consultancy">
                  Interior Architecture &amp; Consultancy
                </option>
                <option value="Landscape Architecture">
                  Landscape Architecture
                </option>
              </select>

              <input
                type="text"
                placeholder="Plot / Area (e.g. 2400 sq.ft) or Budget"
                value={brief.areaOrBudget}
                onChange={(e) =>
                  setBrief({ ...brief, areaOrBudget: e.target.value })
                }
                className="w-full border border-white/15 bg-[#0b0b11] px-3 py-1.5 text-xs font-light text-white placeholder-neutral-500 focus:border-[#E6CFAF] focus:outline-none"
              />

              <input
                type="text"
                placeholder="City & Specs (e.g. Balasore, G+1, Vastu)"
                value={brief.cityAndNotes}
                onChange={(e) =>
                  setBrief({ ...brief, cityAndNotes: e.target.value })
                }
                className="w-full border border-white/15 bg-[#0b0b11] px-3 py-1.5 text-xs font-light text-white placeholder-neutral-500 focus:border-[#E6CFAF] focus:outline-none"
              />

              <button
                type="submit"
                className="w-full border border-[#E6CFAF] bg-gradient-to-r from-[#C8A97E] to-[#E6CFAF] py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-950 transition hover:brightness-110"
              >
                Generate Studio Brief →
              </button>
            </form>
          )}
        </div>
      )}

      {/* 2. FLOATING AI TRIGGER (Shown Cleanly When Drawer Is Closed, Above WhatsApp) */}
      {!isOpen && (
        <div className="fixed right-5 bottom-36 z-40 sm:right-7 sm:bottom-40">
          <div className="group flex flex-row-reverse items-center gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#E6CFAF]/85 bg-[radial-gradient(circle_at_30%_25%,#292116_0%,#09090d_68%,#040406_100%)] text-[#E6CFAF] shadow-[0_16px_45px_rgba(0,0,0,0.95),0_0_32px_rgba(200,169,126,0.34)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-white hover:shadow-[0_20px_55px_rgba(200,169,126,0.55)] active:scale-95"
              aria-label="Open Aanya AuraLine AI Concierge"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 animate-spin rounded-full border border-dashed border-[#C8A97E]/60 [animation-duration:12s]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-0.5 rounded-full border border-[#E6CFAF]/40 transition-transform duration-700 group-hover:scale-110"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 right-1 h-2 w-2 rotate-45 border border-[#E6CFAF] bg-[#09090d] shadow-[0_0_8px_rgba(230,207,175,0.8)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 animate-pulse rounded-full bg-[#C8A97E]/15"
              />

              <svg
                width="28"
                height="15"
                viewBox="0 0 260 130"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="relative z-10 drop-shadow-[0_0_10px_rgba(230,207,175,0.75)] transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  d="M102 68C102 89 85 106 64 106C43 106 26 89 26 68C26 47 43 30 64 30C77 30 88.5 36.5 95.5 46.5L145 104"
                  stroke="#E6CFAF"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M128 44L144 28L206 104H238"
                  stroke="#E6CFAF"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="relative hidden items-center gap-2.5 border border-[#C8A97E]/55 bg-[#07070b]/95 px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#E6CFAF] shadow-[0_12px_32px_rgba(0,0,0,0.9),0_0_20px_rgba(200,169,126,0.18)] backdrop-blur-xl transition-all duration-300 group-hover:-translate-x-1 group-hover:border-[#E6CFAF] sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
              <span>Aanya • AuraLine AI</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}