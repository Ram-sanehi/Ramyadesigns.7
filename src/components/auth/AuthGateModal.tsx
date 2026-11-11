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
  Sparkles,
  Lock,
  CheckCircle2,
} from "lucide-react";

export const AuthGateModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    returnUrlAfterAuth,
    sendEmailOtp,
    verifyEmailOtp,
    sendPhoneOtp,
    verifyPhoneOtp,
    signInWithGoogle,
  } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const [authMethod, setAuthMethod] = useState<"email" | "phone">("email");
  const [step, setStep] = useState<"input" | "otp">("input");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendCode = async (e: React.FormEvent) => {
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
        toast({ title: "Passcode Dispatched", message: res.message, type: "info" });
      } else {
        toast({ title: "Error", message: res.message, type: "error" });
      }
    } else {
      if (!phone || phone.replace(/\D/g, "").length < 10) {
        toast({ title: "Please enter a valid 10-digit mobile number", type: "error" });
        setIsLoading(false);
        return;
      }
      const res = await sendPhoneOtp(phone);
      setIsLoading(false);
      if (res.success) {
        setStep("otp");
        toast({ title: "SMS Code Sent", message: res.message, type: "info" });
      } else {
        toast({ title: "Error", message: res.message, type: "error" });
      }
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      toast({ title: "Please enter the 6-digit access code", type: "error" });
      return;
    }

    setIsLoading(true);
    const res =
      authMethod === "email"
        ? await verifyEmailOtp(email, otp)
        : await verifyPhoneOtp(phone, otp);

    setIsLoading(false);
    if (res.success) {
      toast({
        title: "Welcome to Ramya Designs",
        message: "You are now logged in. Returning to your checkout...",
        type: "success",
      });
      closeAuthModal();
      if (returnUrlAfterAuth) {
        router.push(returnUrlAfterAuth);
      }
    } else {
      toast({ title: "Verification Failed", message: res.message, type: "error" });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      await signInWithGoogle();
      setIsLoading(false);
      toast({
        title: "Signed in with Google",
        message: "Welcome to Ramya Designs.",
        type: "success",
      });
      closeAuthModal();
      if (returnUrlAfterAuth) {
        router.push(returnUrlAfterAuth);
      }
    } catch (e: any) {
      setIsLoading(false);
      toast({ title: "Google Sign-in failed", message: e.message, type: "error" });
    }
  };

  const handleClose = () => {
    setStep("input");
    setOtp("");
    closeAuthModal();
  };

  return (
    <Modal
      isOpen={isAuthModalOpen}
      onClose={handleClose}
      title="Sign In to Ramya Designs"
      subtitle="Sign in securely to complete your order, track tailoring progress, and access your saved dresses."
      maxWidth="md"
    >
      <div className="flex flex-col gap-6 pt-1">
        {/* Atelier Logo Emblem */}
        <div className="flex justify-center -mb-2">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-tulip-200 shadow-soft bg-white">
            <Image
              src="/logo-circle.png"
              alt="Ramya Designs Logo"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Step 1: Input Email or Phone */}
        {step === "input" ? (
          <>
            {/* Google One-Click Login */}
            <button
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full py-3.5 px-4 rounded-xl border border-charcoal-200 bg-white hover:bg-tulip-50/60 font-sans text-xs uppercase tracking-wider font-semibold text-charcoal-800 transition-all flex items-center justify-center gap-3 shadow-xs active:scale-[0.99]"
            >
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
              <span>Continue with Google</span>
            </button>

            {/* Editorial Divider */}
            <div className="flex items-center gap-3">
              <span className="h-[1px] flex-1 bg-tulip-200" />
              <span className="text-[11px] font-sans uppercase tracking-widest text-charcoal-400">
                Or with Passcode
              </span>
              <span className="h-[1px] flex-1 bg-tulip-200" />
            </div>

            {/* Toggle Email vs Phone */}
            <div className="flex rounded-xl bg-tulip-100/60 p-1 border border-tulip-200">
              <button
                type="button"
                onClick={() => setAuthMethod("email")}
                className={`flex-1 py-2 text-xs font-sans font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                  authMethod === "email"
                    ? "bg-white text-rose-600 shadow-xs font-semibold"
                    : "text-charcoal-600 hover:text-charcoal-900"
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email OTP</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthMethod("phone")}
                className={`flex-1 py-2 text-xs font-sans font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                  authMethod === "phone"
                    ? "bg-white text-rose-600 shadow-xs font-semibold"
                    : "text-charcoal-600 hover:text-charcoal-900"
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Phone OTP</span>
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendCode} className="flex flex-col gap-4">
              {authMethod === "email" ? (
                <div>
                  <label className="text-xs font-sans uppercase tracking-wider font-semibold text-charcoal-800 block mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. ananya.sharma@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 bg-white text-sm font-sans text-charcoal-900 focus:outline-none focus:border-rose-500 shadow-xs"
                    autoFocus
                  />
                  <p className="text-[11px] font-sans text-charcoal-500 mt-1.5">
                    We'll send a 6-digit passwordless code. No password required.
                  </p>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-sans uppercase tracking-wider font-semibold text-charcoal-800 block mb-1.5">
                    Mobile Number (India)
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-4 text-xs font-sans font-semibold text-charcoal-500">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full pl-14 pr-4 py-3 rounded-xl border border-rose-200 bg-white text-sm font-sans text-charcoal-900 focus:outline-none focus:border-rose-500 shadow-xs"
                      autoFocus
                    />
                  </div>
                  <p className="text-[11px] font-sans text-charcoal-500 mt-1.5">
                    A secure 6-digit SMS verification code will be sent.
                  </p>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isLoading}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full justify-center py-3.5 mt-2 shadow-elevated"
              >
                Send Access Code
              </Button>
            </form>
          </>
        ) : (
          /* Step 2: OTP Verification */
          <form onSubmit={handleVerifyCode} className="flex flex-col gap-5">
            <div className="text-center">
              <span className="text-xs font-sans text-charcoal-500">
                Enter the 6-digit code sent to
              </span>
              <p className="font-sans font-semibold text-charcoal-900 text-sm mt-0.5">
                {authMethod === "email" ? email : `+91 ${phone}`}
              </p>
            </div>

            <div className="flex justify-center">
              <input
                type="text"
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
                Verify & Continue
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

        {/* Security & Etiquette Footer */}
        <div className="flex items-center justify-center gap-2 pt-2 text-[11px] font-sans text-charcoal-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>256-bit encrypted authentication • Protected by Supabase</span>
        </div>
      </div>
    </Modal>
  );
};
