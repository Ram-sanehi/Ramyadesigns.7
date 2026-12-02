"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/Toast";
import {
  Mail,
  Phone,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const COUNTRY_CODES = [
  { code: "+91", label: "+91 (IN)" },
  { code: "+1", label: "+1 (US)" },
  { code: "+44", label: "+44 (UK)" },
  { code: "+971", label: "+971 (UAE)" },
  { code: "+65", label: "+65 (SG)" },
  { code: "+61", label: "+61 (AU)" },
] as const;

function validatePhoneDigits(digits: string, countryCode: string): string {
  if (!digits) {
    return "Please enter your mobile number.";
  }
  if (countryCode === "+91") {
    if (digits.length !== 10) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      return "Indian mobile numbers must be 10 digits starting with 6, 7, 8, or 9.";
    }
    return "";
  }
  if (digits.length < 7 || digits.length > 15) {
    return "Please enter a valid mobile number (7–15 digits).";
  }
  return "";
}

export const AuthGateModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    continueAsGuest,
    returnUrlAfterAuth,
    sendEmailOtp,
    verifyEmailOtp,
    sendPhoneOtp,
    verifyPhoneOtp,
    signInWithGoogle,
  } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const [authMethod, setAuthMethod] = useState<"phone" | "email">("phone");
  const [step, setStep] = useState<"input" | "otp">("input");
  const [countryCode, setCountryCode] = useState<string>("+91");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const normalizedPhoneDigits = phone.replace(/\D/g, "");
  const fullPhoneNumber = `${countryCode}${normalizedPhoneDigits}`;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (authMethod === "email") {
      if (!email || !email.includes("@")) {
        toast({ title: "Please enter a valid email address", type: "error" });
        setIsLoading(false);
        return;
      }
      const res = await sendEmailOtp(email);
      setIsLoading(false);
      if (res.success) {
        setStep("otp");
        toast({ title: "OTP Sent", message: res.message, type: "info" });
      } else {
        toast({ title: "Error", message: res.message, type: "error" });
      }
    } else {
      const validationError = validatePhoneDigits(normalizedPhoneDigits, countryCode);
      if (validationError) {
        setPhoneError(validationError);
        toast({ title: validationError, type: "error" });
        setIsLoading(false);
        return;
      }
      setPhoneError("");
      const res = await sendPhoneOtp(fullPhoneNumber);
      setIsLoading(false);
      if (res.success) {
        setStep("otp");
        toast({ title: "OTP Sent", message: res.message, type: "info" });
      } else {
        toast({ title: "Error", message: res.message, type: "error" });
      }
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      toast({ title: "Please enter the 6-digit OTP", type: "error" });
      return;
    }

    setIsLoading(true);
    const res =
      authMethod === "email"
        ? await verifyEmailOtp(email, otp)
        : await verifyPhoneOtp(fullPhoneNumber, otp);

    setIsLoading(false);
    if (res.success) {
      toast({
        title: "Welcome to Ramya Designs",
        message:
          returnUrlAfterAuth === "/checkout"
            ? "You are signed in. Continuing to checkout..."
            : "You are now signed in.",
        type: "success",
      });
      const targetUrl = returnUrlAfterAuth;
      setStep("input");
      setOtp("");
      setPhoneError("");
      setAuthMethod("phone");
      closeAuthModal();
      if (targetUrl) {
        router.push(targetUrl);
      }
    } else {
      toast({ title: "OTP Verification Failed", message: res.message, type: "error" });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      await signInWithGoogle(returnUrlAfterAuth || undefined);
      // Browser redirection to accounts.google.com happens automatically via Supabase OAuth
    } catch (e: any) {
      setIsLoading(false);
      toast({
        title: "Google Sign-In",
        message: e.message || "Failed to initiate Google Sign-In.",
        type: "error",
      });
    }
  };

  const handleContinueAsGuest = () => {
    setStep("input");
    setOtp("");
    setPhoneError("");
    setAuthMethod("phone");
    continueAsGuest();
    router.push("/checkout");
  };

  const handleClose = () => {
    setStep("input");
    setOtp("");
    setPhoneError("");
    setAuthMethod("phone");
    closeAuthModal();
  };

  return (
    <Modal
      isOpen={isAuthModalOpen}
      onClose={handleClose}
      title="Sign In to Ramya Designs"
      subtitle="Sign in to track your orders and saved dresses. You can also check out as a guest."
      maxWidth="md"
    >
      <div className="flex flex-col gap-5 pt-1">
        {/* Atelier Logo Emblem */}
        <div className="flex justify-center -mb-1">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-tulip-200 shadow-soft bg-white">
            <Image
              src="/logo-circle.png"
              alt="Ramya Designs Logo"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Step 1: Input Phone or Email */}
        {step === "input" ? (
          <>
            {/* Google One-Click Login + Continue as Guest */}
            <div className="flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-xl border border-charcoal-200 bg-white hover:bg-tulip-50/60 font-sans text-xs tracking-subtle font-semibold text-charcoal-800 transition-all flex items-center justify-center gap-3 shadow-xs active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-charcoal-300 border-t-charcoal-800 rounded-full animate-spin" />
                ) : (
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                )}
                <span>{isLoading ? "Connecting to Google..." : "Continue with Google"}</span>
              </button>

              <button
                type="button"
                onClick={handleContinueAsGuest}
                disabled={isLoading}
                className="text-xs font-sans font-medium text-charcoal-600 hover:text-rose-600 underline underline-offset-4 transition-colors py-1 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Continue as Guest
              </button>
            </div>

            {/* Editorial Divider */}
            <div className="flex items-center gap-3">
              <span className="h-[1px] flex-1 bg-tulip-200" />
              <span className="text-[11px] font-sans uppercase tracking-widest text-charcoal-400">
                Or with Login code
              </span>
              <span className="h-[1px] flex-1 bg-tulip-200" />
            </div>

            {/* Toggle Phone OTP (Default) vs Email OTP */}
            <div
              role="tablist"
              aria-label="Sign-in OTP method"
              className="flex rounded-xl bg-tulip-100/60 p-1 border border-tulip-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={authMethod === "phone"}
                onClick={() => {
                  setAuthMethod("phone");
                  setPhoneError("");
                }}
                className={`flex-1 py-2 text-xs font-sans font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                  authMethod === "phone"
                    ? "bg-white text-rose-600 shadow-xs font-semibold"
                    : "text-charcoal-600 hover:text-charcoal-900"
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Phone OTP</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMethod === "email"}
                onClick={() => {
                  setAuthMethod("email");
                  setPhoneError("");
                }}
                className={`flex-1 py-2 text-xs font-sans font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                  authMethod === "email"
                    ? "bg-white text-rose-600 shadow-xs font-semibold"
                    : "text-charcoal-600 hover:text-charcoal-900"
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email OTP</span>
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
              {authMethod === "phone" ? (
                <div>
                  <label
                    htmlFor="auth-phone-input"
                    className="text-xs font-sans uppercase tracking-wider font-semibold text-charcoal-800 block mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <div
                    className={`flex items-center rounded-xl border bg-white shadow-xs transition-colors overflow-hidden ${
                      phoneError
                        ? "border-red-400 focus-within:border-red-500"
                        : "border-rose-200 focus-within:border-rose-500"
                    }`}
                  >
                    <select
                      id="auth-country-code"
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => {
                        const nextCode = e.target.value;
                        setCountryCode(nextCode);
                        if (phoneError) {
                          setPhoneError(
                            normalizedPhoneDigits
                              ? validatePhoneDigits(normalizedPhoneDigits, nextCode)
                              : ""
                          );
                        }
                      }}
                      className="pl-3.5 pr-2 py-3 bg-tulip-50/50 border-r border-tulip-200 text-xs font-sans font-semibold text-charcoal-800 focus:outline-none cursor-pointer shrink-0"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code} className="bg-white text-charcoal-900">
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      id="auth-phone-input"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={countryCode === "+91" ? 12 : 16}
                      value={phone}
                      onChange={(e) => {
                        const sanitized = e.target.value.replace(/[^\d\s]/g, "");
                        setPhone(sanitized);
                        if (phoneError) {
                          const nextDigits = sanitized.replace(/\D/g, "");
                          setPhoneError(
                            nextDigits ? validatePhoneDigits(nextDigits, countryCode) : ""
                          );
                        }
                      }}
                      onBlur={() => {
                        if (normalizedPhoneDigits) {
                          setPhoneError(
                            validatePhoneDigits(normalizedPhoneDigits, countryCode)
                          );
                        }
                      }}
                      placeholder={countryCode === "+91" ? "98765 43210" : "Phone number"}
                      aria-invalid={Boolean(phoneError)}
                      aria-describedby={phoneError ? "auth-phone-error" : "auth-phone-hint"}
                      className="w-full px-3.5 py-3 bg-transparent text-sm font-sans text-charcoal-900 focus:outline-none"
                      autoFocus
                    />
                  </div>
                  {phoneError ? (
                    <p
                      id="auth-phone-error"
                      role="alert"
                      className="text-[11px] font-sans text-red-600 mt-1.5"
                    >
                      {phoneError}
                    </p>
                  ) : (
                    <p
                      id="auth-phone-hint"
                      className="text-[11px] font-sans text-charcoal-500 mt-1.5"
                    >
                      We&apos;ll send a 6-digit OTP via SMS. No password required.
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="auth-email-input"
                    className="text-xs font-sans uppercase tracking-wider font-semibold text-charcoal-800 block mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="auth-email-input"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. ananya.sharma@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 bg-white text-sm font-sans text-charcoal-900 focus:outline-none focus:border-rose-500 shadow-xs"
                    autoFocus
                  />
                  <p className="text-[11px] font-sans text-charcoal-500 mt-1.5">
                    We&apos;ll send a 6-digit login code to your email. No password required.
                  </p>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full justify-center py-3.5 mt-1 shadow-elevated"
              >
                Send OTP
              </Button>
            </form>
          </>
        ) : (
          /* Step 2: OTP Verification */
          <form onSubmit={handleVerifyOtp} className="flex flex-col gap-5">
            <div className="text-center">
              <span className="text-xs font-sans text-charcoal-500">
                Enter the 6-digit OTP sent to
              </span>
              <p className="font-sans font-semibold text-charcoal-900 text-sm mt-0.5">
                {authMethod === "email" ? email.trim() : `${countryCode} ${normalizedPhoneDigits}`}
              </p>
            </div>

            <div className="flex justify-center">
              <input
                type="text"
                inputMode="numeric"
                aria-label="6-digit OTP"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="• • • • • •"
                className="w-48 text-center py-3 tracking-[0.5em] text-2xl font-serif bg-white rounded-xl border border-rose-300 focus:outline-none focus:border-rose-600 focus:ring-2 focus:ring-tulip-200 shadow-xs font-bold text-charcoal-900"
                autoFocus
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isLoading}
                rightIcon={<CheckCircle2 className="w-4 h-4" />}
                className="w-full justify-center py-3.5 shadow-elevated"
              >
                Verify OTP & Continue
              </Button>

              <button
                type="button"
                onClick={() => setStep("input")}
                className="text-xs font-sans text-rose-600 hover:underline py-1 text-center"
              >
                Change {authMethod === "email" ? "Email" : "Phone Number"}
              </button>
            </div>
          </form>
        )}

        {/* Security Footer */}
        <div className="flex items-center justify-center gap-2 pt-1 text-[11px] font-sans text-charcoal-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Secure sign-in</span>
        </div>
      </div>
    </Modal>
  );
};
