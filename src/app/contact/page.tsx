"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { IMAGES } from "@/constants/images";
import { safeGetStorageArray, safeSetStorageJSON } from "@/lib/localStorage";
import {
  CONTENT_CONFIG,
  SHOW_VALET_PARKING,
  SOCIAL_LINKS,
  ALTERATIONS_COPY,
} from "@/config/content";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Sparkles,
  ChevronDown,
  CheckCircle2,
  Navigation,
  Compass,
  ArrowRight,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";

const FAQS = [
  {
    q: "How long does a made-to-measure dress take to craft?",
    a: "Standard sizes ship within 3 to 5 business days. Custom made-to-measure dresses take around 7 to 10 business days, hand-cut and stitched specifically to your bust, waist, hips, and height measurements.",
  },
  {
    q: "Can I customize necklines, sleeves, or hem length?",
    a: "Yes! Every dress can be customized with sleeves of your choice, modest necklines, or adjusted hem lengths. Simply leave a note when placing your order or message us directly on WhatsApp.",
  },
  {
    q: "Do you offer in-person visits and fittings at Ramya Designs Studio in Mumbai?",
    a: "Yes! Ramya Designs Studio welcomes visitors by appointment from Tuesday to Sunday. You can touch and feel fabric swatches, try sample dresses, and discuss custom stitching with Ramya and our team.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes. Ramya Designs Studio delivers worldwide via express courier partners. International orders arrive within 5 to 8 business days and are packed in our signature gift boxes with care guides.",
  },
  {
    q: "What is your policy on fittings and alterations?",
    a: `${ALTERATIONS_COPY} We arrange doorstep pickup and adjust the fit so your dress feels just right on you.`,
  },
];

const STUDIO_FULL_ADDRESS = CONTENT_CONFIG.studio.address.full;
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  STUDIO_FULL_ADDRESS
)}`;
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  STUDIO_FULL_ADDRESS
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

interface StudioStatus {
  isOpen: boolean;
  text: string;
}

function getStudioStatus(): StudioStatus {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23",
    }).formatToParts(new Date());

    const map: Record<string, string> = {};
    for (const p of parts) {
      map[p.type] = p.value;
    }

    const weekday = map.weekday;
    const hour = parseInt(map.hour || "0", 10);
    const minute = parseInt(map.minute || "0", 10);

    const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dayIndex = WEEKDAYS.indexOf(weekday);
    const totalMinutes = hour * 60 + minute;

    // Studio hours: Tuesday to Sunday 11:00 AM to 7:30 PM (11:00 to 19:30). Monday is closed.
    const OPEN_MINUTES = 11 * 60; // 11:00 AM = 660 min
    const CLOSE_MINUTES = 19 * 60 + 30; // 7:30 PM = 1170 min
    const isClosedDay = dayIndex === 1; // Monday (1) is closed

    const isOpen = !isClosedDay && totalMinutes >= OPEN_MINUTES && totalMinutes < CLOSE_MINUTES;

    if (isOpen) {
      return { isOpen: true, text: "Open now" };
    }

    // Determine next opening day
    let nextDayIndex = dayIndex;
    if (!isClosedDay && totalMinutes < OPEN_MINUTES) {
      // It is Tue-Sun before 11:00 AM -> opens today
      nextDayIndex = dayIndex;
    } else {
      // Opens tomorrow or next open day
      nextDayIndex = (dayIndex + 1) % 7;
      // If next day is Monday (index 1), skip to Tuesday (index 2)
      if (nextDayIndex === 1) {
        nextDayIndex = 2;
      }
    }

    const nextDayName = WEEKDAYS[nextDayIndex];
    return {
      isOpen: false,
      text: `Closed now · Opens ${nextDayName} 11:00 AM`,
    };
  } catch {
    return {
      isOpen: false,
      text: "Closed now · Opens Tue 11:00 AM",
    };
  }
}

const INQUIRY_OPTIONS = [
  "Bridal",
  "Festive",
  "Custom order",
  "Order status",
  "Other",
] as const;

export default function ContactPage() {
  const { toast } = useToast();

  const [studioStatus, setStudioStatus] = useState<StudioStatus>(() => getStudioStatus());

  useEffect(() => {
    // Keep studio open status synced in Asia/Kolkata timezone
    setStudioStatus(getStudioStatus());
    const interval = setInterval(() => {
      setStudioStatus(getStudioStatus());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Contact Form State: Name, WhatsApp number, Inquiry type, Message, WhatsApp consent
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [inquiryType, setInquiryType] = useState("");
  const [message, setMessage] = useState("");
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    whatsappNumber?: string;
    inquiryType?: string;
    message?: string;
    whatsappConsent?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validateName = (val: string): string | undefined => {
    const trimmed = val.trim();
    if (!trimmed) return "Please enter your name.";
    if (trimmed.length < 2) return "Name must be at least 2 characters.";
    return undefined;
  };

  const validateWhatsappNumber = (val: string): string | undefined => {
    const trimmed = val.trim();
    if (!trimmed) return "Please enter your WhatsApp number.";
    if (/[a-zA-Z]/.test(trimmed)) {
      return "Please enter a valid phone number using digits only.";
    }
    const digits = trimmed.replace(/\D/g, "");
    const indianMobileDigits =
      digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;

    if (indianMobileDigits.length === 10) {
      if (!/^[6-9]\d{9}$/.test(indianMobileDigits)) {
        return "Indian mobile numbers must be 10 digits starting with 6, 7, 8, or 9.";
      }
      return undefined;
    }

    if (trimmed.startsWith("+") && digits.length >= 10 && digits.length <= 15) {
      return undefined;
    }

    return "Please enter a valid 10-digit WhatsApp number (e.g. +91 98765 43210).";
  };

  const validateInquiryType = (val: string): string | undefined => {
    if (!val) return "Please select an inquiry type.";
    return undefined;
  };

  const validateMessage = (val: string): string | undefined => {
    const trimmed = val.trim();
    if (!trimmed) return "Please write a message.";
    if (trimmed.length < 10) {
      return "Please enter at least 10 characters so our team can assist you.";
    }
    return undefined;
  };

  const validateWhatsappConsent = (checked: boolean): string | undefined => {
    if (!checked) {
      return "Please agree to receive WhatsApp replies about your inquiry.";
    }
    return undefined;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: validateName(name),
      whatsappNumber: validateWhatsappNumber(whatsappNumber),
      inquiryType: validateInquiryType(inquiryType),
      message: validateMessage(message),
      whatsappConsent: validateWhatsappConsent(whatsappConsent),
    };

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) {
      setErrors(newErrors);
      toast({
        title: "Please Check the Form",
        message: "Please fix the highlighted fields below to send your inquiry.",
        type: "error",
      });
      return;
    }

    const cleanName = name.trim();
    setErrors({});
    setIsSubmitting(true);

    const inquiry = {
      name: cleanName,
      whatsappNumber: whatsappNumber.trim(),
      inquiryType,
      message: message.trim(),
      whatsappConsent,
      createdAt: new Date().toISOString(),
    };
    const existingList = safeGetStorageArray<Record<string, unknown>>(
      "ramya_contact_messages",
      (item) => (item && typeof item === "object" ? (item as Record<string, unknown>) : null)
    );
    existingList.unshift(inquiry);
    safeSetStorageJSON("ramya_contact_messages", existingList);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedName(cleanName);
      setSubmitted(true);
      toast({
        title: "Message Sent",
        message: `Thanks, ${cleanName}! Our team will reply on WhatsApp within 24 hours.`,
        type: "success",
      });
    }, 500);
  };

  const handleResetForm = () => {
    setName("");
    setSubmittedName("");
    setWhatsappNumber("");
    setInquiryType("");
    setMessage("");
    setWhatsappConsent(false);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen pt-32 pb-24 bg-blush-50 text-charcoal-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-rose-600 font-sans text-xs font-semibold uppercase tracking-widest bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200/80 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ramya Designs Studio</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal-900 font-normal tracking-tight mb-4">
            Connect with Ramya Designs Studio
          </h1>
          <p className="font-sans text-sm sm:text-base text-charcoal-600 leading-relaxed font-light">
            Whether you have questions about custom stitching, sizing advice, or want to schedule a visit to our Mumbai studio, we&apos;d love to assist you.
          </p>
        </div>

        {/* TOP CONTACT CHANNELS BAR: Phone, WhatsApp (with soft rose button), Email */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {/* 1. Phone Number */}
          <div className="bg-white rounded-3xl border border-tulip-200/80 p-6 shadow-soft hover:shadow-card transition-all flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blush-50 border border-tulip-200 text-rose-600 flex items-center justify-center shrink-0 shadow-xs">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-sans uppercase tracking-widest text-charcoal-500 font-semibold block mb-0.5">
                  Direct Phone
                </span>
                <a
                  href="tel:+919214517402"
                  className="font-mono text-lg font-medium text-charcoal-900 hover:text-rose-600 transition-colors block"
                >
                  +91 92145 17402
                </a>
                <p className="font-sans text-xs text-charcoal-500 mt-1">
                  Call our studio tailoring team
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-tulip-100 flex items-center justify-between text-xs font-sans text-charcoal-500">
              <span>Studio Hours</span>
              <span className="font-medium text-charcoal-800">Tue – Sun, 11:00 AM – 7:30 PM</span>
            </div>
          </div>

          {/* 2. WhatsApp Number & Softer Rose-Toned WhatsApp Button */}
          <div className="bg-gradient-to-b from-white to-blush-50/70 rounded-3xl border-2 border-rose-200 shadow-soft hover:shadow-card transition-all flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-start gap-4 p-6 pb-2">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0 shadow-xs">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-semibold block mb-0.5">
                  WhatsApp Number
                </span>
                <a
                  href={`${SOCIAL_LINKS.whatsapp.url}?text=Hello%20Ramya%20Designs%20Studio,%20I%20would%20like%20to%20inquire%20about%20a%20dress%20and%20studio%20fitting.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-lg font-medium text-charcoal-900 hover:text-rose-600 transition-colors block"
                >
                  {SOCIAL_LINKS.whatsapp.handle}
                </a>
                <p className="font-sans text-xs text-charcoal-500 mt-1">
                  Styling advice, photos &amp; sketches
                </p>
              </div>
            </div>

            {/* Softer Rose-toned WhatsApp Button */}
            <div className="p-6 pt-2">
              <a
                href={`${SOCIAL_LINKS.whatsapp.url}?text=Hello%20Ramya%20Designs%20Studio,%20I%20would%20like%20to%20inquire%20about%20a%20dress%20and%20studio%20fitting.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-4 rounded-full bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white font-sans text-xs font-semibold shadow-soft hover:shadow-card transition-all group"
              >
                <MessageCircle className="w-4 h-4 fill-white/20 group-hover:scale-110 transition-transform" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 3. Email Inquiries */}
          <div className="bg-white rounded-3xl border border-tulip-200/80 p-6 shadow-soft hover:shadow-card transition-all flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blush-50 border border-tulip-200 text-rose-600 flex items-center justify-center shrink-0 shadow-xs">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-sans uppercase tracking-widest text-charcoal-500 font-semibold block mb-0.5">
                  Email Address
                </span>
                <a
                  href="mailto:hello@ramyadesigns.com"
                  className="font-sans text-base sm:text-lg font-medium text-charcoal-900 hover:text-rose-600 transition-colors block break-all"
                >
                  hello@ramyadesigns.com
                </a>
                <p className="font-sans text-xs text-charcoal-500 mt-1">
                  Custom bridal orders &amp; inquiries
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-tulip-100 flex items-center justify-between text-xs font-sans text-charcoal-500">
              <span>Response Time</span>
              <span className="font-medium text-charcoal-800">Within 1 business day</span>
            </div>
          </div>
        </div>

        {/* 2-Column: Left Studio Address & Hours Below, Right Simplified Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          {/* LEFT: Studio Hours, Address & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-tulip-200 shadow-soft p-8 space-y-6">
              <div>
                <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-semibold block mb-1">
                  Location &amp; Timings
                </span>
                <h2 className="font-serif text-2xl text-charcoal-900">
                  Ramya Designs Studio
                </h2>
              </div>

              {/* Studio Photo Banner */}
              <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-tulip-200">
                <Image
                  src={IMAGES.studio.exterior}
                  alt="Ramya Designs Studio Kala Ghoda Mumbai"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white drop-shadow-sm">
                  <span className="text-[10px] uppercase tracking-widest font-sans font-semibold bg-rose-600/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-white shadow-xs">
                    Kala Ghoda, Mumbai
                  </span>
                  <span className="text-[11px] font-sans text-white font-medium drop-shadow-sm">
                    By Appointment
                  </span>
                </div>
              </div>

              <div className="space-y-5 font-sans text-xs text-charcoal-600">
                {/* Studio Address */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-blush-50 border border-tulip-200 text-rose-600 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-charcoal-900 block text-sm font-semibold mb-0.5">
                      Studio Address
                    </strong>
                    <p className="leading-relaxed text-charcoal-700">
                      Studio 4, Heritage Arts Enclave, Rampart Row,
                      Kala Ghoda, Fort, Mumbai, Maharashtra 400001
                    </p>
                  </div>
                </div>

                {/* Studio Visiting Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-blush-50 border border-tulip-200 text-rose-600 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-charcoal-900 block text-sm font-semibold mb-0.5">
                      Studio Visiting Hours
                    </strong>
                    <p className="text-charcoal-800 font-medium">Tuesday – Sunday: 11:00 AM – 7:30 PM</p>
                    <p className="text-charcoal-500 mt-0.5">Mondays reserved for custom pattern cutting and stitching.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* REAL GOOGLE MAPS EMBED */}
            <div className="bg-white rounded-3xl border border-tulip-200 shadow-soft overflow-hidden">
              <div className="relative">
                {/* Responsive Map Container */}
                <div className="relative h-64 sm:h-72 w-full bg-tulip-50 overflow-hidden">
                  <iframe
                    title="Ramya Designs Studio Location"
                    src={GOOGLE_MAPS_EMBED_URL}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Studio Location Card: In-flow cleanly below map on mobile to avoid broken overlap, floating overlay on desktop */}
                <div className="p-4 sm:p-0 sm:absolute sm:top-3 sm:left-3 sm:max-w-[280px] z-10">
                  <div className="bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-rose-200 shadow-soft">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-semibold text-charcoal-900 leading-snug">
                          Ramya Designs Studio
                        </h4>
                        <p className="text-[11px] font-sans text-charcoal-600 mt-0.5 leading-tight">
                          Studio 4, Rampart Row, Kala Ghoda, Mumbai
                        </p>
                        <a
                          href={GOOGLE_MAPS_DIRECTIONS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-rose-600 hover:text-rose-700 hover:underline"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          <span>Get Directions in Google Maps →</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blush-50/70 border-t border-tulip-100 flex items-center justify-between text-xs font-sans text-charcoal-600">
                {SHOW_VALET_PARKING ? (
                  <span className="flex items-center gap-1.5 text-[11px]">
                    <Compass className="w-3.5 h-3.5 text-rose-500" />
                    <span>Valet parking available on Rampart Row</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>{CONTENT_CONFIG.studio.address.locality}</span>
                  </span>
                )}
                <span
                  suppressHydrationWarning
                  className={`text-[11px] ${
                    studioStatus.isOpen
                      ? "font-semibold text-emerald-700"
                      : "font-medium text-charcoal-500"
                  }`}
                >
                  {studioStatus.text}
                </span>
              </div>
            </div>

            {/* Social Channels Card */}
            <div className="bg-white rounded-3xl border border-tulip-200 shadow-soft p-6">
              <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-semibold block mb-1">
                Stay Connected
              </span>
              <h3 className="font-serif text-lg text-charcoal-900 mb-1.5">
                Official Social Channels
              </h3>
              <p className="font-sans text-xs text-charcoal-600 font-light mb-4 leading-relaxed">
                Follow Ramya Designs Studio for bridal fitting videos, fabric reels, and new handmade dress previews.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <a
                  href={SOCIAL_LINKS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-blush-50/70 border border-tulip-200/80 hover:bg-rose-50 hover:border-rose-300 text-charcoal-800 hover:text-rose-600 transition-all group text-center"
                >
                  <Instagram className="w-5 h-5 text-rose-500 mb-1.5 group-hover:scale-110 transition-transform" />
                  <span className="font-sans text-xs font-medium">{SOCIAL_LINKS.instagram.name}</span>
                  <span className="font-sans text-[10px] text-charcoal-500 mt-0.5">{SOCIAL_LINKS.instagram.handle}</span>
                </a>
                <a
                  href={SOCIAL_LINKS.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-blush-50/70 border border-tulip-200/80 hover:bg-rose-50 hover:border-rose-300 text-charcoal-800 hover:text-rose-600 transition-all group text-center"
                >
                  <Facebook className="w-5 h-5 text-rose-500 mb-1.5 group-hover:scale-110 transition-transform" />
                  <span className="font-sans text-xs font-medium">{SOCIAL_LINKS.facebook.name}</span>
                  <span className="font-sans text-[10px] text-charcoal-500 mt-0.5">{SOCIAL_LINKS.facebook.handle}</span>
                </a>
                <a
                  href={SOCIAL_LINKS.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-blush-50/70 border border-tulip-200/80 hover:bg-rose-50 hover:border-rose-300 text-charcoal-800 hover:text-rose-600 transition-all group text-center"
                >
                  <Youtube className="w-5 h-5 text-rose-500 mb-1.5 group-hover:scale-110 transition-transform" />
                  <span className="font-sans text-xs font-medium">{SOCIAL_LINKS.youtube.name}</span>
                  <span className="font-sans text-[10px] text-charcoal-500 mt-0.5">{SOCIAL_LINKS.youtube.handle}</span>
                </a>
                <a
                  href={SOCIAL_LINKS.pinterest.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-blush-50/70 border border-tulip-200/80 hover:bg-rose-50 hover:border-rose-300 text-charcoal-800 hover:text-rose-600 transition-all group text-center"
                >
                  <svg className="w-5 h-5 fill-current text-rose-500 mb-1.5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                  </svg>
                  <span className="font-sans text-xs font-medium">{SOCIAL_LINKS.pinterest.name}</span>
                  <span className="font-sans text-[10px] text-charcoal-500 mt-0.5">{SOCIAL_LINKS.pinterest.handle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTACT FORM (Name, WhatsApp number, Inquiry type, Message, Consent checkbox, Send button) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-tulip-200 shadow-soft p-8 sm:p-12">
            {submitted ? (
              <div className="text-center py-10 space-y-5">
                <div className="w-16 h-16 rounded-full bg-tulip-100 text-rose-600 mx-auto flex items-center justify-center shadow-xs">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-sans uppercase tracking-widest text-rose-600 font-bold block">
                    Message Received
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-charcoal-900">
                    Inquiry Sent
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-charcoal-700 max-w-md mx-auto leading-relaxed">
                    Thanks, {submittedName}! Our team will reply on WhatsApp within 24 hours.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link href="/shop" className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      className="w-full"
                    >
                      Back to Shop
                    </Button>
                  </Link>
                  <Button
                    variant="secondary"
                    onClick={handleResetForm}
                    className="w-full sm:w-auto"
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-semibold block mb-1">
                    Send a Message
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-charcoal-900">
                    We&apos;d Love to Hear From You
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-1 font-light">
                    Have questions about a design, custom measurements, or a studio appointment? Leave your message below.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Field 1: Name */}
                  <Input
                    id="contact-name"
                    label="Name *"
                    placeholder="e.g. Priya Sharma"
                    value={name}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      setName(nextVal);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: validateName(nextVal) }));
                      }
                    }}
                    onBlur={(e) => {
                      setErrors((prev) => ({ ...prev, name: validateName(e.target.value) }));
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    error={errors.name}
                    required
                  />

                  {/* Field 2: WhatsApp number */}
                  <Input
                    id="contact-whatsapp-number"
                    label="WhatsApp Number *"
                    type="tel"
                    inputMode="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={whatsappNumber}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      setWhatsappNumber(nextVal);
                      if (errors.whatsappNumber) {
                        setErrors((prev) => ({
                          ...prev,
                          whatsappNumber: validateWhatsappNumber(nextVal),
                        }));
                      }
                    }}
                    onBlur={(e) => {
                      setErrors((prev) => ({
                        ...prev,
                        whatsappNumber: validateWhatsappNumber(e.target.value),
                      }));
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.whatsappNumber)}
                    error={errors.whatsappNumber}
                    helperText="We will message you back directly on WhatsApp."
                    required
                  />

                  {/* Field 3: Inquiry type */}
                  <div className="w-full flex flex-col gap-1.5 text-left">
                    <label
                      htmlFor="contact-inquiry-type"
                      className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-700"
                    >
                      Inquiry type *
                    </label>
                    <div className="relative">
                      <select
                        id="contact-inquiry-type"
                        value={inquiryType}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setInquiryType(nextVal);
                          if (errors.inquiryType) {
                            setErrors((prev) => ({
                              ...prev,
                              inquiryType: validateInquiryType(nextVal),
                            }));
                          }
                        }}
                        onBlur={(e) => {
                          setErrors((prev) => ({
                            ...prev,
                            inquiryType: validateInquiryType(e.target.value),
                          }));
                        }}
                        aria-required="true"
                        aria-invalid={Boolean(errors.inquiryType)}
                        aria-describedby={
                          errors.inquiryType ? "contact-inquiry-type-error" : undefined
                        }
                        required
                        className={`w-full appearance-none bg-white/80 font-sans text-sm rounded-DEFAULT border px-4 py-3 pr-10 transition-all duration-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-tulip-200/50 shadow-xs cursor-pointer ${
                          inquiryType ? "text-charcoal-900" : "text-charcoal-400"
                        } ${
                          errors.inquiryType
                            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                            : "border-rose-200/90 focus:border-rose-500"
                        }`}
                      >
                        <option value="">Select an inquiry type</option>
                        {INQUIRY_OPTIONS.map((option) => (
                          <option key={option} value={option} className="text-charcoal-900">
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-charcoal-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                    {errors.inquiryType && (
                      <p
                        id="contact-inquiry-type-error"
                        role="alert"
                        className="text-xs text-red-500 font-sans mt-0.5"
                      >
                        {errors.inquiryType}
                      </p>
                    )}
                  </div>

                  {/* Field 4: Message */}
                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-700 block"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        setMessage(nextVal);
                        if (errors.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: validateMessage(nextVal),
                          }));
                        }
                      }}
                      onBlur={(e) => {
                        setErrors((prev) => ({
                          ...prev,
                          message: validateMessage(e.target.value),
                        }));
                      }}
                      placeholder="How can we help you? Tell us about your dress inquiry, custom fitting, or questions..."
                      aria-required="true"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={`w-full px-4 py-3 text-xs sm:text-sm font-sans rounded-xl border ${
                        errors.message
                          ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                          : "border-tulip-200 focus:border-rose-500 focus:ring-tulip-200/50"
                      } bg-white focus:outline-none focus:ring-2 text-charcoal-900 shadow-xs`}
                      required
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="text-xs text-red-500 font-sans mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Field 5: WhatsApp Replies Consent Checkbox */}
                  <div className="flex flex-col gap-1 text-left">
                    <label
                      htmlFor="contact-whatsapp-consent"
                      className="flex items-start gap-2.5 cursor-pointer select-none text-xs sm:text-sm font-sans text-charcoal-700"
                    >
                      <input
                        id="contact-whatsapp-consent"
                        type="checkbox"
                        checked={whatsappConsent}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setWhatsappConsent(checked);
                          if (errors.whatsappConsent) {
                            setErrors((prev) => ({
                              ...prev,
                              whatsappConsent: validateWhatsappConsent(checked),
                            }));
                          }
                        }}
                        aria-required="true"
                        aria-invalid={Boolean(errors.whatsappConsent)}
                        aria-describedby={
                          errors.whatsappConsent ? "contact-consent-error" : undefined
                        }
                        required
                        className="mt-0.5 h-4 w-4 rounded border-rose-300 text-rose-500 focus:ring-rose-400 accent-rose-500 cursor-pointer shrink-0"
                      />
                      <span>
                        I agree to receive WhatsApp replies about my inquiry.{" "}
                        <span className="text-rose-600" aria-hidden="true">
                          *
                        </span>
                      </span>
                    </label>
                    {errors.whatsappConsent && (
                      <p id="contact-consent-error" role="alert" className="text-xs text-red-500 font-sans mt-0.5">
                        {errors.whatsappConsent}
                      </p>
                    )}
                  </div>
                </div>

                {/* Response Notice & Send Button */}
                <div className="pt-2 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-sans text-rose-700 bg-tulip-50 border border-tulip-200/80 rounded-xl px-4 py-2.5">
                    <Clock className="w-4 h-4 text-rose-500 shrink-0" />
                    <span className="font-semibold">Reply within 24 hours</span>
                    <span className="text-charcoal-500">• Our studio team will WhatsApp you directly.</span>
                  </div>

                  {/* Send Button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={isSubmitting}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Send
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* STUDIO & WORKSHOP EXPERIENCE 3-PHOTO SHOWCASE */}
        <section className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold mb-2 block font-sans">
              Visit Our Studio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900">
              Inside Ramya Designs Studio
            </h2>
            <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-2 font-light">
              From first sketches and fabric selection to hand-embroidery and final trial, every dress is crafted with love right here in Mumbai.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group rounded-3xl overflow-hidden bg-white border border-tulip-200 shadow-soft">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={IMAGES.studio.fittingRoom}
                  alt="Private Fitting Suite at Ramya Designs Studio"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white drop-shadow-sm">
                  <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-tulip-200">
                    Fitting Room
                  </span>
                  <h3 className="font-serif text-lg font-medium text-white">
                    Private Fitting Room
                  </h3>
                </div>
              </div>
              <div className="p-5 font-sans text-xs text-charcoal-700 leading-relaxed font-normal">
                A cozy, calm space designed for relaxed trials, sizing consultations, and bridal fittings with mirrors and natural light.
              </div>
            </div>

            <div className="group rounded-3xl overflow-hidden bg-white border border-tulip-200 shadow-soft">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={IMAGES.studio.fabricLibrary}
                  alt="Silk & Swatch Library at Ramya Designs Studio"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white drop-shadow-sm">
                  <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-tulip-200">
                    Fabric Studio
                  </span>
                  <h3 className="font-serif text-lg font-medium text-white">
                    Fabric &amp; Swatch Library
                  </h3>
                </div>
              </div>
              <div className="p-5 font-sans text-xs text-charcoal-700 leading-relaxed font-normal">
                Touch handloom silks, airy georgettes, custom borders, and delicate beadwork samples to choose the perfect match for your dress.
              </div>
            </div>

            <div className="group rounded-3xl overflow-hidden bg-white border border-tulip-200 shadow-soft">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={IMAGES.studio.artisanWorkshop}
                  alt="The Master Karigar Workshop at Ramya Designs Studio"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white drop-shadow-sm">
                  <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-tulip-200">
                    Handmade with Care
                  </span>
                  <h3 className="font-serif text-lg font-medium text-white">
                    Our Artisan Workshop
                  </h3>
                </div>
              </div>
              <div className="p-5 font-sans text-xs text-charcoal-600 leading-relaxed font-light">
                Where our skilled tailors and embroidery artisans cut, stitch, and finish each dress with care and precise attention to detail.
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS ACCORDION */}
        <section className="max-w-4xl mx-auto pt-4">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold mb-2 block font-sans">
              Friendly Answers
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-tulip-200 shadow-soft overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg text-charcoal-900"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-rose-600 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 font-sans text-xs sm:text-sm text-charcoal-600 leading-relaxed border-t border-tulip-100 font-light">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
