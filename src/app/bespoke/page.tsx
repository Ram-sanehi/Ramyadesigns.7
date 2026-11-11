"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { uploadImageToStorage } from "@/lib/storage";
import { ShopBespokeFaq } from "@/components/ui/ShopBespokeFaq";
import {
  Sparkles,
  Upload,
  X,
  CheckCircle2,
  Ruler,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Clock,
  Camera,
  Heart,
  ChevronDown,
  Package,
  Layers,
} from "lucide-react";

type OccasionOption = "Bridal" | "Party Wear" | "Festive" | "Other";
type BudgetOption = "₹10,000-₹20,000" | "₹20,000-₹40,000" | "₹40,000+";

const BESPOKE_INSPIRATIONS = [
  {
    title: "Hand-Pleated Bridal Gown",
    occasion: "Bridal" as OccasionOption,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Velvet & Pearl Evening Dress",
    occasion: "Party Wear" as OccasionOption,
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Raw Silk Festive Anarkali",
    occasion: "Festive" as OccasionOption,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85",
  },
  {
    title: "Pastel Silk Organza Dress",
    occasion: "Other" as OccasionOption,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=85",
  },
];

export default function BespokeInquiryPage() {
  const { toast } = useToast();

  // Wizard Step State (1, 2, 3)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Step 1: Contact
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  // Step 2: Occasion & Budget Range
  const [occasion, setOccasion] = useState<OccasionOption>("Bridal");
  const [budgetRange, setBudgetRange] = useState<BudgetOption>("₹20,000-₹40,000");

  // Step 3: Inspiration Photo, Measurements & Short Note
  const [referenceImages, setReferenceImages] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [measurements, setMeasurements] = useState({
    bust: "",
    waist: "",
    hips: "",
    height: "",
  });
  const [shortNote, setShortNote] = useState("");

  // Validation Errors
  const [errors, setErrors] = useState<{
    fullName?: string;
    phone?: string;
    city?: string;
  }>({});

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    fullName: string;
    phone: string;
    city: string;
    occasion: string;
    budgetRange: string;
    hasPhotos: boolean;
    note: string;
  } | null>(null);

  // Upload handler for Step 3
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const res = await uploadImageToStorage(file, "portfolio");
        if (res.url) {
          setReferenceImages((prev) => [...prev, res.url]);
        }
      }
      toast({
        title: "Photo Uploaded",
        message: `${files.length} inspiration photo(s) added.`,
        type: "success",
      });
    } catch {
      toast({
        title: "Upload Failed",
        message: "Could not upload image. Please try again or share on WhatsApp.",
        type: "error",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    setReferenceImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Step 1 -> Step 2 validation
  const handleNextStep1 = () => {
    const newErrors: { fullName?: string; phone?: string; city?: string } = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Please enter your full name";
    }
    if (!phone.trim()) {
      newErrors.phone = "Please enter your WhatsApp number";
    }
    if (!city.trim()) {
      newErrors.city = "Please enter your delivery city";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast({
        title: "Required Details Missing",
        message: "Please fill in your name, WhatsApp number, and city to continue.",
        type: "error",
      });
      return;
    }

    setErrors({});
    setCurrentStep(2);
  };

  // Final Form Submit (Step 3)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phone.trim() || !city.trim()) {
      setCurrentStep(1);
      toast({
        title: "Required Details Missing",
        message: "Please ensure your contact details are filled in.",
        type: "error",
      });
      return;
    }

    setIsSubmitting(true);
    const ticketId = `BESPOKE-${Math.floor(1000 + Math.random() * 9000)}`;

    const inquiryRecord = {
      ticketId,
      fullName,
      phone,
      city,
      occasion,
      budgetRange,
      measurements,
      shortNote,
      referenceImages,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = localStorage.getItem("ramya_bespoke_inquiries");
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(inquiryRecord);
      localStorage.setItem("ramya_bespoke_inquiries", JSON.stringify(list));
    } catch {}

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedTicket({
        ticketId,
        fullName,
        phone,
        city,
        occasion,
        budgetRange,
        hasPhotos: referenceImages.length > 0,
        note: shortNote,
      });
      toast({
        title: "Request Sent",
        message: `Your bespoke request #${ticketId} has been sent! We will reply within 24 hours.`,
        type: "success",
      });
    }, 600);
  };

  const handleResetForm = () => {
    setCurrentStep(1);
    setFullName("");
    setPhone("");
    setCity("");
    setOccasion("Bridal");
    setBudgetRange("₹20,000-₹40,000");
    setReferenceImages([]);
    setMeasurements({ bust: "", waist: "", hips: "", height: "" });
    setShortNote("");
    setSubmittedTicket(null);
  };

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-24 bg-blush-50 text-charcoal-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-rose-700 font-sans text-xs font-semibold uppercase tracking-widest bg-tulip-100/80 px-3.5 py-1.5 rounded-full border border-tulip-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span>Made with love, made for you</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-charcoal-900 font-normal tracking-tight mb-3">
            Order a Custom Dress
          </h1>
          <p className="font-sans text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
            Every custom dress is tailored to your exact measurements, fabric choice, and style preferences. Share your idea in 3 quick steps below.
          </p>
        </div>

        {submittedTicket ? (
          /* SUCCESS STATE */
          <div className="bg-white rounded-3xl border border-tulip-200/80 shadow-soft p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-tulip-100 text-rose-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-sans uppercase tracking-widest text-rose-600 font-bold block">
                Request Received
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal-900">
                #{submittedTicket.ticketId}
              </h2>
              <p className="font-sans text-sm text-charcoal-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-charcoal-900">{submittedTicket.fullName}</strong>! We have received your custom dress request for <strong className="text-charcoal-900">{submittedTicket.occasion}</strong>.
              </p>
            </div>

            {/* Request Summary Box */}
            <div className="p-5 rounded-2xl bg-blush-50/80 border border-tulip-200 max-w-md mx-auto text-left font-sans text-xs space-y-2.5 text-charcoal-700">
              <div className="flex justify-between border-b border-tulip-100 pb-2">
                <span className="text-charcoal-500">Contact:</span>
                <span className="font-medium text-charcoal-900">{submittedTicket.phone} ({submittedTicket.city})</span>
              </div>
              <div className="flex justify-between border-b border-tulip-100 pb-2">
                <span className="text-charcoal-500">Occasion:</span>
                <span className="font-medium text-charcoal-900">{submittedTicket.occasion}</span>
              </div>
              <div className="flex justify-between border-b border-tulip-100 pb-2">
                <span className="text-charcoal-500">Budget Range:</span>
                <span className="font-medium text-charcoal-900">{submittedTicket.budgetRange}</span>
              </div>
              {submittedTicket.hasPhotos && (
                <div className="flex justify-between border-b border-tulip-100 pb-2">
                  <span className="text-charcoal-500">Inspiration Photos:</span>
                  <span className="font-medium text-charcoal-900">Attached</span>
                </div>
              )}
              <div className="flex justify-between text-rose-700 font-medium pt-0.5">
                <span>Response Time:</span>
                <span>Reply within 24 hours</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/919214517402?text=${encodeURIComponent(
                  `Hello Ramya Designs Studio! I just sent a custom dress request #${submittedTicket.ticketId} for ${submittedTicket.fullName} (${submittedTicket.occasion}, Budget: ${submittedTicket.budgetRange}). Would love to discuss sketches and ideas!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button variant="primary" size="lg" leftIcon={<MessageCircle className="w-4 h-4" />} className="w-full">
                  Chat on WhatsApp Now
                </Button>
              </a>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleResetForm}
                className="w-full sm:w-auto"
              >
                Send Another Request
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Quick Occasion Selector Cards */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-semibold block">
                  Design Inspiration
                </span>
                <span className="text-xs font-sans text-charcoal-500">
                  Tap to pre-select occasion
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {BESPOKE_INSPIRATIONS.map((insp, idx) => {
                  const isSelected = occasion === insp.occasion;
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        setOccasion(insp.occasion);
                        toast({
                          title: "Occasion Set",
                          message: `Selected: ${insp.occasion}`,
                          type: "info",
                        });
                      }}
                      className={`group cursor-pointer rounded-2xl overflow-hidden bg-white border transition-all duration-300 ${
                        isSelected
                          ? "border-rose-500 ring-2 ring-rose-300/50 shadow-soft scale-[1.02]"
                          : "border-tulip-200/80 hover:border-rose-300 shadow-xs"
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-tulip-100">
                        <Image
                          src={insp.image}
                          alt={insp.title}
                          fill
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/25 to-transparent" />
                        <div className="absolute bottom-2 left-2 right-2 text-white">
                          <span className="text-[10px] uppercase tracking-wider font-semibold block text-white drop-shadow-md">
                            {insp.occasion}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3-STEP BESPOKE WIZARD CARD */}
            <div
              id="bespoke-form-card"
              className="bg-white rounded-3xl sm:rounded-[2.5rem] border border-tulip-200 shadow-soft p-6 sm:p-10"
            >
              {/* PROGRESS BAR */}
              <div className="mb-8">
                {/* Step Numbers & Titles */}
                <div className="grid grid-cols-3 gap-2 text-center mb-3">
                  {[
                    { step: 1, title: "Your Details" },
                    { step: 2, title: "Occasion & Budget" },
                    { step: 3, title: "Inspiration & Notes" },
                  ].map((item) => {
                    const isCompleted = currentStep > item.step;
                    const isActive = currentStep === item.step;
                    return (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => {
                          if (item.step < currentStep) {
                            setCurrentStep(item.step as 1 | 2 | 3);
                          }
                        }}
                        disabled={item.step > currentStep}
                        className={`flex flex-col items-center gap-1.5 transition-all text-xs font-sans ${
                          isActive
                            ? "text-rose-700 font-semibold cursor-default"
                            : isCompleted
                            ? "text-rose-600 hover:text-rose-800 cursor-pointer"
                            : "text-charcoal-400 cursor-not-allowed"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-xs ${
                            isActive
                              ? "bg-rose-500 text-white ring-4 ring-tulip-100 scale-105"
                              : isCompleted
                              ? "bg-rose-600 text-white"
                              : "bg-white border border-tulip-200 text-charcoal-400"
                          }`}
                        >
                          {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : item.step}
                        </div>
                        <span className="hidden sm:inline text-xs font-medium">{item.title}</span>
                        <span className="sm:hidden text-[11px] font-medium">Step {item.step}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Track Line */}
                <div className="w-full bg-tulip-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-rose-500 h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: currentStep === 1 ? "33.3%" : currentStep === 2 ? "66.6%" : "100%",
                    }}
                  />
                </div>
              </div>

              {/* FORM CONTAINER */}
              <form onSubmit={handleSubmit} noValidate>
                {/* ================= STEP 1 ================= */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="border-b border-tulip-100 pb-3">
                      <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-semibold block">
                        Step 1 of 3
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
                        Your Contact Details
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-1 font-light">
                        Tell us who this custom dress is for and where you would like it delivered.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Full Name */}
                      <Input
                        label="Full Name *"
                        placeholder="e.g. Priya Sharma"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        error={errors.fullName}
                        required
                      />

                      {/* WhatsApp Number */}
                      <Input
                        label="WhatsApp Number *"
                        placeholder="e.g. +91 98765 43210"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        error={errors.phone}
                        helperText="We will message you on WhatsApp to discuss ideas and sketches."
                        required
                      />

                      {/* City */}
                      <Input
                        label="City *"
                        placeholder="e.g. Mumbai"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
                        }}
                        error={errors.city}
                        required
                      />
                    </div>

                    <div className="pt-4 flex justify-end">
                      <Button
                        type="button"
                        variant="primary"
                        size="lg"
                        onClick={handleNextStep1}
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                        className="w-full sm:w-auto"
                      >
                        Continue to Step 2
                      </Button>
                    </div>
                  </div>
                )}

                {/* ================= STEP 2 ================= */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="border-b border-tulip-100 pb-3">
                      <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-semibold block">
                        Step 2 of 3
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
                        Occasion & Budget Range
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-1 font-light">
                        Select the celebration you are dressing for and your comfortable budget.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Dropdown 1: Occasion (Bridal, Party Wear, Festive, Other) */}
                      <div className="space-y-1.5 text-left">
                        <label
                          htmlFor="occasion-select"
                          className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-700 block"
                        >
                          Occasion *
                        </label>
                        <div className="relative">
                          <select
                            id="occasion-select"
                            value={occasion}
                            onChange={(e) => setOccasion(e.target.value as OccasionOption)}
                            className="w-full bg-white text-charcoal-900 font-sans text-sm rounded-DEFAULT border border-rose-200 px-4 py-3.5 pr-10 focus:outline-none focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-tulip-200/50 shadow-xs appearance-none cursor-pointer"
                          >
                            <option value="Bridal">Bridal</option>
                            <option value="Party Wear">Party Wear</option>
                            <option value="Festive">Festive</option>
                            <option value="Other">Other</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-charcoal-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <p className="text-[11px] font-sans text-charcoal-500">
                          Select the event or style category.
                        </p>
                      </div>

                      {/* Dropdown 2: Budget Range (₹10,000-₹20,000, ₹20,000-₹40,000, ₹40,000+) */}
                      <div className="space-y-1.5 text-left">
                        <label
                          htmlFor="budget-select"
                          className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-700 block"
                        >
                          Budget Range *
                        </label>
                        <div className="relative">
                          <select
                            id="budget-select"
                            value={budgetRange}
                            onChange={(e) => setBudgetRange(e.target.value as BudgetOption)}
                            className="w-full bg-white text-charcoal-900 font-sans text-sm rounded-DEFAULT border border-rose-200 px-4 py-3.5 pr-10 focus:outline-none focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-tulip-200/50 shadow-xs appearance-none cursor-pointer"
                          >
                            <option value="₹10,000-₹20,000">₹10,000-₹20,000</option>
                            <option value="₹20,000-₹40,000">₹20,000-₹40,000</option>
                            <option value="₹40,000+">₹40,000+</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-charcoal-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                        <p className="text-[11px] font-sans text-charcoal-500">
                          Handmade custom dresses from ₹10,000.
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <Button
                        type="button"
                        variant="ghost"
                        size="md"
                        onClick={() => setCurrentStep(1)}
                        leftIcon={<ArrowLeft className="w-4 h-4" />}
                        className="w-full sm:w-auto"
                      >
                        Back to Step 1
                      </Button>

                      <Button
                        type="button"
                        variant="primary"
                        size="lg"
                        onClick={() => setCurrentStep(3)}
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                        className="w-full sm:w-auto"
                      >
                        Continue to Step 3
                      </Button>
                    </div>
                  </div>
                )}

                {/* ================= STEP 3 ================= */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="border-b border-tulip-100 pb-3">
                      <span className="text-[11px] font-sans uppercase tracking-widest text-rose-600 font-semibold block">
                        Step 3 of 3
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-medium">
                        Inspiration, Measurements & Notes
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-1 font-light">
                        All items in this step are optional. Share whatever you have right now.
                      </p>
                    </div>

                    {/* 1. Upload Inspiration Photo (Optional) */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-blush-50/80 border border-tulip-200 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <label className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-800 flex items-center gap-1.5">
                            <Camera className="w-3.5 h-3.5 text-rose-500" />
                            <span>Upload Inspiration Photo (Optional)</span>
                          </label>
                          <p className="text-xs font-sans text-charcoal-500 mt-0.5 font-light">
                            Have a dress photo, sketch, or neckline you like? Attach it here.
                          </p>
                        </div>

                        <label className="cursor-pointer px-4 py-2 rounded-xl bg-white hover:bg-rose-50 border border-tulip-200 text-rose-700 text-xs font-sans font-medium flex items-center gap-1.5 transition-colors shadow-xs self-start sm:self-auto">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{isUploading ? "Uploading..." : "Choose Photo"}</span>
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                            disabled={isUploading}
                          />
                        </label>
                      </div>

                      {referenceImages.length > 0 && (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
                          {referenceImages.map((imgUrl, idx) => (
                            <div
                              key={idx}
                              className="relative aspect-square rounded-xl overflow-hidden border border-tulip-200 bg-white"
                            >
                              <Image
                                src={imgUrl}
                                alt="Inspiration reference"
                                fill
                                className="object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(idx)}
                                className="absolute top-1 right-1 p-1 rounded-full bg-charcoal-900/70 text-white hover:bg-red-600 transition-colors"
                                title="Remove photo"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* 2. Measurements (Optional) */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-white border border-tulip-200 space-y-3">
                      <div>
                        <label className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-800 flex items-center gap-1.5">
                          <Ruler className="w-3.5 h-3.5 text-rose-500" />
                          <span>Measurements (Optional)</span>
                        </label>
                        {/* Required note: "You can share these later on WhatsApp" */}
                        <div className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tulip-100/90 text-rose-700 text-xs font-medium border border-tulip-200">
                          <MessageCircle className="w-3.5 h-3.5 text-rose-500" />
                          <span>You can share these later on WhatsApp</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-sans text-xs pt-1">
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-medium mb-1">
                            Bust (in)
                          </label>
                          <Input
                            type="number"
                            step="0.5"
                            placeholder="e.g. 34"
                            value={measurements.bust}
                            onChange={(e) => setMeasurements({ ...measurements, bust: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-medium mb-1">
                            Waist (in)
                          </label>
                          <Input
                            type="number"
                            step="0.5"
                            placeholder="e.g. 28"
                            value={measurements.waist}
                            onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-medium mb-1">
                            Hips (in)
                          </label>
                          <Input
                            type="number"
                            step="0.5"
                            placeholder="e.g. 38"
                            value={measurements.hips}
                            onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-charcoal-600 font-medium mb-1">
                            Height
                          </label>
                          <Input
                            type="text"
                            placeholder="e.g. 5'5&quot;"
                            value={measurements.height}
                            onChange={(e) => setMeasurements({ ...measurements, height: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    {/* 3. Short Note */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-800 block">
                        Short Note (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={shortNote}
                        onChange={(e) => setShortNote(e.target.value)}
                        placeholder="e.g. Looking for a soft blush rose dress with subtle pearl work for an evening reception..."
                        className="w-full px-4 py-3 text-xs sm:text-sm font-sans rounded-xl border border-rose-200 bg-white focus:outline-none focus:ring-2 focus:ring-tulip-200/50 focus:border-rose-500 text-charcoal-900 shadow-xs"
                      />
                    </div>

                    {/* Submission Area */}
                    <div className="pt-4 border-t border-tulip-100 space-y-4">
                      {/* Show "Reply within 24 hours" above the Submit button */}
                      <div className="flex items-center gap-2 text-xs font-sans text-rose-700 bg-tulip-50 border border-tulip-200/80 rounded-xl px-4 py-2.5">
                        <Clock className="w-4 h-4 text-rose-500 shrink-0" />
                        <span className="font-semibold">Reply within 24 hours</span>
                        <span className="text-charcoal-500">• Our design team will review your details and message you on WhatsApp.</span>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                        <Button
                          type="button"
                          variant="ghost"
                          size="md"
                          onClick={() => setCurrentStep(2)}
                          leftIcon={<ArrowLeft className="w-4 h-4" />}
                          className="w-full sm:w-auto"
                        >
                          Back to Step 2
                        </Button>

                        {/* Submit button text: "Send my request" */}
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          isLoading={isSubmitting}
                          rightIcon={<Sparkles className="w-4 h-4" />}
                          className="w-full sm:w-auto px-8"
                        >
                          Send my request
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* HOW BESPOKE WORKS: 3 SIMPLE STEPS */}
            <section className="pt-10 pb-6 border-t border-tulip-200/70">
              <div className="text-center max-w-xl mx-auto mb-8">
                <span className="text-[11px] uppercase tracking-widest text-rose-600 font-semibold mb-1 block font-sans">
                  Simple & Stress-Free
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-normal">
                  How Bespoke Works
                </h2>
                <p className="font-sans text-xs sm:text-sm text-charcoal-600 mt-1 font-light">
                  Getting your custom dress made is as easy as sending a message.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Step 1 */}
                <div className="bg-white rounded-3xl border border-tulip-200/80 p-6 text-center shadow-soft flex flex-col items-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-tulip-100 text-rose-600 flex items-center justify-center shadow-xs">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-sans uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-tulip-100 text-rose-700 font-bold">
                    Step 1
                  </span>
                  <h3 className="font-serif text-lg text-charcoal-900 font-medium">
                    Tell us your idea
                  </h3>
                  <p className="font-sans text-xs text-charcoal-600 leading-relaxed font-light">
                    Fill the short form or message us on WhatsApp with photos, occasions, or styles you have in mind.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="bg-white rounded-3xl border border-tulip-200/80 p-6 text-center shadow-soft flex flex-col items-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-tulip-100 text-rose-600 flex items-center justify-center shadow-xs">
                    <Ruler className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-sans uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-tulip-100 text-rose-700 font-bold">
                    Step 2
                  </span>
                  <h3 className="font-serif text-lg text-charcoal-900 font-medium">
                    We measure and make it
                  </h3>
                  <p className="font-sans text-xs text-charcoal-600 leading-relaxed font-light">
                    We guide you through quick measurements on WhatsApp, pick matching silks, and stitch your dress with love.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="bg-white rounded-3xl border border-tulip-200/80 p-6 text-center shadow-soft flex flex-col items-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-tulip-100 text-rose-600 flex items-center justify-center shadow-xs">
                    <Package className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-sans uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-tulip-100 text-rose-700 font-bold">
                    Step 3
                  </span>
                  <h3 className="font-serif text-lg text-charcoal-900 font-medium">
                    It arrives at your door
                  </h3>
                  <p className="font-sans text-xs text-charcoal-600 leading-relaxed font-light">
                    Delivered in our signature pink gift box with complimentary alterations if you ever need a minor adjustment.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* BESPOKE FAQS */}
        <ShopBespokeFaq
          title="Bespoke Orders FAQ"
          subtitle="Everything you need to know about custom tailoring, delivery, alterations, and payments."
        />
      </div>
    </main>
  );
}
