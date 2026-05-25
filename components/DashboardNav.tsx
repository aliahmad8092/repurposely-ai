"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useState, useEffect } from "react";
import { getUserSubscription } from "@/lib/firebase/subscription";
import { getUserProfile } from "@/lib/firebase/userProfile";
import { APP_CONFIG } from "@/lib/config/app";
import type { UserSubscription } from "@/lib/types";
import type { UserProfile } from "@/lib/types/user";
import Link from "next/link";
import { motion } from "framer-motion";
import UserMenu from "./UserMenu";

export default function DashboardNav() {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (user) {
      loadSubscription();
      loadUserProfile();
    }
  }, [user]);

  // Reload subscription periodically to keep credits display fresh
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      loadSubscription();
    }, 5000); // Refresh every 5 seconds

    return () => clearInterval(interval);
  }, [user]);

  const loadSubscription = async () => {
    if (!user) return;
    
    try {
      const sub = await getUserSubscription(user.uid);
      setSubscription(sub);
    } catch (err) {
      console.error("Failed to load subscription:", err);
    }
  };

  const loadUserProfile = async () => {
    if (!user) return;
    
    try {
      const profile = await getUserProfile(user.uid);
      setUserProfile(profile);
    } catch (err) {
      console.error("Failed to load user profile:", err);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const getCreditBadgeColor = () => {
    if (!subscription) return "";
    
    if (subscription.credits === 0) {
      return "bg-red-50 text-red-700 border-2 border-red-300 hover:bg-red-100 animate-pulse";
    }
    
    const percentageRemaining = (subscription.credits / subscription.maxCredits) * 100;
    
    if (percentageRemaining <= 50) {
      return "bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100";
    }
    
    return "bg-green-50 text-green-700 border border-green-200 hover:bg-green-100";
  };

  const getCreditBadgeTitle = () => {
    if (!subscription) return "Loading credits...";
    
    if (subscription.credits === 0) {
      return "No credits remaining! Click to upgrade your plan.";
    }
    
    if (subscription.subscriptionStatus === "trialing") {
      return `Trial credits: ${subscription.credits} of ${subscription.maxCredits} remaining. Click to view plans.`;
    }
    
    return "Click to view pricing plans";
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="border-b border-slate-200 bg-white sticky top-0 z-50 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              className="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors cursor-pointer"
              title="Go to homepage"
            >
              {APP_CONFIG.name}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Credits Badge */}
            {subscription && (
              <Link
                href="/dashboard/pricing"
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${getCreditBadgeColor()}`}
                title={getCreditBadgeTitle()}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="font-bold">{subscription.credits}</span>
                <span>/</span>
                <span>{subscription.maxCredits}</span>
                <span className="text-xs opacity-80">
                  {subscription.credits === 0 ? "⚠️ No credits" : "credits"}
                </span>
              </Link>
            )}
            
            {/* User Menu */}
            {user && (
              <UserMenu 
                userProfile={userProfile}
                userEmail={user.email || ""}
              />
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
