"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PADDLE_PRICING_PLANS } from "@/lib/config/paddle";
import { getUserSubscription } from "@/lib/firebase/subscription";
import { useToast } from "@/contexts/ToastContext";
import { APP_CONFIG } from "@/lib/config/app";
import { openPaddleCheckout, initPaddle } from "@/lib/paddle/client";
import type { UserSubscription } from "@/lib/types";
import Link from "next/link";

export default function PublicPricingPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);
  const [paddleReady, setPaddleReady] = useState(false);

  useEffect(() => {
    // Initialize Paddle on component mount
    initPaddle().then((paddle) => {
      if (paddle) {
        setPaddleReady(true);
      }
    });
  }, []);

  useEffect(() => {
    if (user) {
      loadSubscription();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  const loadSubscription = async () => {
    if (!user) return;

    try {
      const sub = await getUserSubscription(user.uid);
      setSubscription(sub);
    } catch (err) {
      console.error("Failed to load subscription:", err);
      // Don't show error toast for public page
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = async (planId: string) => {
    if (!user) {
      // Redirect to signup for non-authenticated users
      router.push("/auth/register");
      return;
    }

    if (!paddleReady) {
      showToast("Payment system is loading. Please try again in a moment.", "warning");
      return;
    }

    const plan = PADDLE_PRICING_PLANS.find((p) => p.id === planId);
    if (!plan) return;

    setProcessingPlan(planId);

    try {
      await openPaddleCheckout({
        priceId: plan.paddlePriceId,
        userId: user.uid,
        userEmail: user.email || "",
        onSuccess: () => {
          showToast("Checkout opened successfully!", "success");
        },
        onError: (error) => {
          console.error("Checkout error:", error);
          showToast("Failed to open checkout. Please try again.", "error");
          setProcessingPlan(null);
        },
      });
    } catch (err: any) {
      console.error("Checkout error:", err);
      showToast(err.message || "Failed to start checkout. Please try again.", "error");
    } finally {
      // Reset processing state after a delay
      setTimeout(() => setProcessingPlan(null), 2000);
    }
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Simple Navbar */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link 
              href="/" 
              className="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors cursor-pointer"
            >
              {APP_CONFIG.name}
            </Link>
            <div className="flex items-center gap-4">
              {user ? (
                <Link href="/dashboard" className="btn-primary">
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="text-slate-700 hover:text-primary-600 font-medium transition-colors cursor-pointer"
                  >
                    Sign In
                  </Link>
                  <Link href="/auth/register" className="btn-primary">
                    Get Started Free
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Pricing Content */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
              Choose Your Plan
            </h1>
            <p className="text-xl text-slate-600 mb-2">
              Scale your content creation with the perfect plan
            </p>
            <p className="text-lg text-primary-600 font-semibold">
              ✨ Start with 2 FREE trial generations - No credit card required
            </p>
            
            {/* Trial User Badge */}
            {subscription?.subscriptionStatus === "trialing" && (
              <div className="mt-6 inline-block">
                <div className="px-6 py-3 bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-300 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🎉</span>
                    <div className="text-left">
                      <div className="font-bold text-slate-900">
                        You're on Free Trial
                      </div>
                      <div className="text-sm text-slate-600">
                        {subscription.credits} of {subscription.maxCredits} trial generations remaining
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PADDLE_PRICING_PLANS.map((plan, index) => {
              // Trial users should NOT see "Current Plan" on any paid plan
              const isTrial = subscription?.subscriptionStatus === "trialing";
              const isCurrentPlan = !isTrial && subscription?.plan === plan.id && subscription?.subscriptionStatus === "active";
              const isProcessing = processingPlan === plan.id;

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`card relative ${
                    plan.popular
                      ? "border-2 border-primary-500 shadow-xl"
                      : "border border-slate-200"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="px-4 py-1 bg-primary-600 text-white text-sm font-semibold rounded-full">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4 h-12">
                      {plan.description}
                    </p>
                    <div className="mb-6">
                      <span className="text-5xl font-bold text-slate-900">
                        ${plan.price}
                      </span>
                      <span className="text-slate-600">/{plan.interval}</span>
                    </div>

                    <div className="mb-6">
                      <div className="text-3xl font-bold text-primary-600 mb-1">
                        {plan.credits}
                      </div>
                      <div className="text-sm text-slate-600">
                        generations/month
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8 text-left">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path d="M5 13l4 4L19 7"></path>
                          </svg>
                          <span className="text-slate-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {isCurrentPlan ? (
                      <button
                        disabled
                        className="w-full px-6 py-3 bg-slate-100 text-slate-500 font-semibold rounded-lg cursor-not-allowed"
                      >
                        Current Plan
                      </button>
                    ) : (
                      <button
                        onClick={() => handleSelectPlan(plan.id)}
                        disabled={isProcessing}
                        className={
                          plan.popular
                            ? "btn-primary w-full"
                            : "btn-secondary w-full"
                        }
                      >
                        {isProcessing ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg
                              className="animate-spin h-5 w-5"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Processing...
                          </span>
                        ) : user ? (
                          isTrial ? (
                            `Start ${plan.name} Plan`
                          ) : (
                            `Upgrade to ${plan.name}`
                          )
                        ) : (
                          "Start Free Trial"
                        )}
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            {user ? (
              <Link
                href="/dashboard"
                className="text-slate-600 hover:text-primary-600 transition-colors cursor-pointer"
              >
                ← Back to Dashboard
              </Link>
            ) : (
              <Link
                href="/"
                className="text-slate-600 hover:text-primary-600 transition-colors cursor-pointer"
              >
                ← Back to Home
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
