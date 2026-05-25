"use client";

import { useState, useEffect } from "react";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { getUserSubscription } from "@/lib/firebase/subscription";
import { PADDLE_PRICING_PLANS } from "@/lib/config/paddle";
import { useToast } from "@/contexts/ToastContext";
import { APP_CONFIG } from "@/lib/config/app";
import type { UserSubscription } from "@/lib/types";
import Link from "next/link";

export default function AccountPage() {
  const { user, loading: authLoading } = useProtectedRoute();
  const router = useRouter();
  const { showToast } = useToast();
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadSubscription();
    }
  }, [user]);

  const loadSubscription = async () => {
    if (!user) return;

    try {
      const sub = await getUserSubscription(user.uid);
      setSubscription(sub);
    } catch (err) {
      console.error("Failed to load subscription:", err);
      showToast("Failed to load subscription details", "error");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: any) => {
    if (!date) return "N/A";
    const d = date.toDate ? date.toDate() : new Date(date);
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(d);
  };

  // Get plan details with fallback for trial users
  const getPlanDisplay = () => {
    if (!subscription) {
      return {
        name: "No Plan",
        price: 0,
        description: "Trial",
        features: [],
      };
    }

    // Check if it's a trial user
    if (subscription.subscriptionStatus === "trialing") {
      return {
        name: "Free Trial",
        price: 0,
        description: `${subscription.maxCredits} trial generations`,
        features: [
          `${subscription.maxCredits} free content generations`,
          "Test all platform formats",
          "Experience AI-powered content",
          "No credit card required",
        ],
      };
    }

    // Find the plan from pricing config
    const plan = PADDLE_PRICING_PLANS.find((p) => p.id === subscription.plan);
    
    if (plan) {
      return {
        name: plan.name,
        price: plan.price,
        description: `${plan.credits} credits per month`,
        features: plan.features,
      };
    }

    // Fallback for undefined plans
    return {
      name: subscription.plan?.charAt(0).toUpperCase() + subscription.plan?.slice(1) || "Unknown",
      price: 0,
      description: "Custom plan",
      features: [`${subscription.maxCredits} credits per month`],
    };
  };

  const currentPlan = getPlanDisplay();

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading account details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Account</h1>
          <p className="text-slate-600">
            Manage your subscription and account details
          </p>
        </div>

        {/* Profile Information */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Profile Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700">
                {user?.email}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                User ID
              </label>
              <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-mono text-sm">
                {user?.uid}
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Details */}
        <div className="card mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-1">
                Subscription
              </h2>
              <p className="text-sm text-slate-600">
                Your current plan and usage
              </p>
            </div>
            <Link
              href="/dashboard/pricing"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors cursor-pointer"
            >
              {subscription?.subscriptionStatus === "trialing" ? "Upgrade Now" : "Change Plan"}
            </Link>
          </div>

          {/* Show subscription missing warning if no subscription */}
          {!subscription && (
            <div className="p-6 bg-yellow-50 border-2 border-yellow-300 rounded-lg mb-6">
              <div className="flex items-start gap-3">
                <div className="text-2xl">⚠️</div>
                <div>
                  <h3 className="font-bold text-yellow-900 mb-2">
                    Subscription Not Found
                  </h3>
                  <p className="text-sm text-yellow-800 mb-4">
                    Your account doesn't have a subscription yet. Get 2 free trial credits to start!
                  </p>
                  <Link
                    href="/dashboard"
                    className="inline-block px-6 py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    Get Trial Credits
                  </Link>
                </div>
              </div>
            </div>
          )}

          {subscription && (
            <>
              <div className="grid md:grid-cols-2 gap-6">
            {/* Current Plan */}
            <div className="p-4 bg-gradient-to-br from-primary-50 to-indigo-50 border border-primary-200 rounded-lg">
              <div className="text-sm text-primary-700 font-medium mb-1">
                Current Plan
              </div>
              <div className="text-3xl font-bold text-primary-900 mb-2">
                {currentPlan.name}
              </div>
              <div className="text-sm text-slate-600">
                {currentPlan.price === 0
                  ? currentPlan.description
                  : `$${currentPlan.price}/month`}
              </div>
            </div>

            {/* Credits */}
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg">
              <div className="text-sm text-indigo-700 font-medium mb-1">
                Credits Remaining
              </div>
              <div className="text-3xl font-bold text-indigo-900 mb-2">
                {subscription?.credits || 0}
                <span className="text-lg text-slate-600">
                  /{subscription?.maxCredits || 0}
                </span>
              </div>
              <div className="w-full bg-white rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 transition-all"
                  style={{
                    width: `${
                      ((subscription?.credits || 0) /
                        (subscription?.maxCredits || 1)) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Subscription Status */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-slate-600 mb-1">Status</div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      subscription?.subscriptionStatus === "active"
                        ? "bg-green-500"
                        : subscription?.subscriptionStatus === "past_due"
                        ? "bg-yellow-500"
                        : "bg-slate-400"
                    }`}
                  />
                  <span className="font-medium text-slate-900 capitalize">
                    {subscription?.subscriptionStatus || "Active"}
                  </span>
                </div>
              </div>
              {subscription?.currentPeriodEnd && subscription?.plan !== "free" && (
                <div>
                  <div className="text-sm text-slate-600 mb-1">
                    Next Billing Date
                  </div>
                  <div className="font-medium text-slate-900">
                    {formatDate(subscription.currentPeriodEnd)}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Plan Features */}
          {currentPlan.features && currentPlan.features.length > 0 && (
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="text-sm font-medium text-slate-700 mb-3">
                Your Plan Includes:
              </div>
              <ul className="space-y-2">
                {currentPlan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <svg
                      className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          </>
          )}
        </div>

        {/* Billing Information */}
        {subscription?.paddleSubscriptionId && (
          <div className="card mb-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              Billing Information
            </h2>
            <div className="space-y-4">
              {subscription?.paddleCustomerId && (
                <div>
                  <div className="text-sm text-slate-600 mb-1">
                    Paddle Customer ID
                  </div>
                  <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-mono text-sm">
                    {subscription.paddleCustomerId}
                  </div>
                </div>
              )}
              {subscription?.paddleSubscriptionId && (
                <div>
                  <div className="text-sm text-slate-600 mb-1">
                    Subscription ID
                  </div>
                  <div className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-mono text-sm">
                    {subscription.paddleSubscriptionId}
                  </div>
                </div>
              )}
              <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                <p className="text-sm text-slate-700">
                  To update your payment method, view invoices, or manage your subscription,
                  please log into the{" "}
                  <a
                    href="https://vendors.paddle.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium underline cursor-pointer"
                  >
                    Paddle Dashboard
                  </a>
                  {" "}or contact support for assistance.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Danger Zone */}
        {subscription?.paddleSubscriptionId && (
          <div className="card border-red-200 bg-red-50">
            <h2 className="text-xl font-semibold text-red-900 mb-4">
              Danger Zone
            </h2>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium text-red-900 mb-1">
                    Cancel Subscription
                  </div>
                  <p className="text-sm text-red-700">
                    You will lose access to premium features at the end of your
                    billing period.
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (
                      confirm(
                        "Are you sure you want to cancel your subscription?"
                      )
                    ) {
                      alert("Contact support to cancel: support@repurposely.ai");
                    }
                  }}
                  className="px-4 py-2 bg-white border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors cursor-pointer font-medium"
                >
                  Cancel Plan
                </button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}