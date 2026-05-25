"use client";

import { useState, useEffect } from "react";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { saveBrandProfile, getBrandProfile } from "@/lib/firebase/brandProfile";
import { TONE_OPTIONS, NICHE_OPTIONS, AUDIENCE_OPTIONS } from "@/lib/types";
import { useToast } from "@/contexts/ToastContext";
import {
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  deleteUser,
} from "firebase/auth";
import { auth } from "@/lib/firebase/config";
import type { BrandProfile } from "@/lib/types";

export default function SettingsPage() {
  const { user, loading } = useProtectedRoute();
  const router = useRouter();
  const { showToast } = useToast();

  // Brand Profile State
  const [brandName, setBrandName] = useState("");
  const [tone, setTone] = useState("professional");
  const [niche, setNiche] = useState("saas");
  const [targetAudience, setTargetAudience] = useState("founders");
  const [writingStyleNotes, setWritingStyleNotes] = useState("");
  const [visualStyle, setVisualStyle] = useState("modern and clean");
  const [colors, setColors] = useState("vibrant and professional");
  const [saving, setSaving] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);

  // Password Change State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    if (user) {
      loadBrandProfile();
    }
  }, [user]);

  const loadBrandProfile = async () => {
    if (!user) return;

    try {
      setLoadingProfile(true);
      const profile = await getBrandProfile(user.uid);
      
      if (profile) {
        setBrandName(profile.brandName || "");
        setTone(profile.tone);
        setNiche(profile.niche);
        setTargetAudience(profile.targetAudience);
        setWritingStyleNotes(profile.writingStyleNotes || "");
        setVisualStyle(profile.visualStyle || "modern and clean");
        setColors(profile.colors || "vibrant and professional");
      } else {
        // Profile doesn't exist yet - use defaults
        console.log("No brand profile found, using defaults");
      }
    } catch (err: any) {
      console.error("Failed to load brand profile:", err);
      
      // Check if it's a permission error
      if (err.message?.includes("permission") || err.message?.includes("PERMISSION_DENIED")) {
        showToast("Please update Firestore security rules. See FIRESTORE_SECURITY_RULES.txt", "error");
      } else {
        showToast("Failed to load brand profile. Using defaults.", "error");
      }
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleSaveBrand = async () => {
    if (!user) return;

    setSaving(true);

    try {
      await saveBrandProfile({
        userId: user.uid,
        brandName,
        tone,
        niche,
        targetAudience,
        writingStyleNotes,
        visualStyle,
        colors,
      });

      showToast("Brand profile saved successfully!", "success");
    } catch (err: any) {
      console.error("Save brand profile error:", err);
      showToast(err.message || "Failed to save brand profile", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!user || !auth.currentUser) return;

    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      showToast("Please fill in all password fields", "warning");
      return;
    }

    if (newPassword.length < 6) {
      showToast("New password must be at least 6 characters", "warning");
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast("Passwords do not match", "warning");
      return;
    }

    setChangingPassword(true);

    try {
      // Re-authenticate user
      const credential = EmailAuthProvider.credential(
        user.email!,
        currentPassword
      );
      await reauthenticateWithCredential(auth.currentUser, credential);

      // Update password
      await updatePassword(auth.currentUser, newPassword);

      showToast("Password changed successfully!", "success");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      console.error("Change password error:", err);
      if (err.code === "auth/wrong-password") {
        showToast("Current password is incorrect", "error");
      } else if (err.code === "auth/requires-recent-login") {
        showToast("Please log out and log in again before changing your password", "warning");
      } else {
        showToast(err.message || "Failed to change password", "error");
      }
    } finally {
      setChangingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!user || !auth.currentUser) return;

    const confirmed = confirm(
      "⚠️ WARNING: Are you sure you want to delete your account? This action cannot be undone. All your data, generations, and subscription will be permanently deleted."
    );

    if (!confirmed) return;

    const password = prompt("Please enter your password to confirm account deletion:");
    if (!password) return;

    try {
      // Re-authenticate
      const credential = EmailAuthProvider.credential(user.email!, password);
      await reauthenticateWithCredential(auth.currentUser, credential);

      // Delete user
      await deleteUser(auth.currentUser);

      showToast("Your account has been deleted successfully.", "info");
      setTimeout(() => router.push("/"), 2000);
    } catch (err: any) {
      console.error("Delete account error:", err);
      if (err.code === "auth/wrong-password") {
        showToast("Incorrect password. Account deletion cancelled.", "error");
      } else if (err.code === "auth/requires-recent-login") {
        showToast("Please log out and log in again before deleting your account", "warning");
      } else {
        showToast(err.message || "Failed to delete account", "error");
      }
    }
  };

  if (loading || loadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Settings</h1>
          <p className="text-slate-600">
            Manage your preferences and account security
          </p>
        </div>

        {/* Brand Settings */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Brand Voice
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Configure your brand voice to personalize all generated content
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Brand Name
                <span className="text-slate-500 font-normal ml-2">(Optional)</span>
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="input-field"
                placeholder="Your brand or company name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Brand Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="input-field cursor-pointer"
              >
                {TONE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Industry/Niche
              </label>
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="input-field cursor-pointer"
              >
                {NICHE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Target Audience
              </label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="input-field cursor-pointer"
              >
                {AUDIENCE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Writing Style Notes
                <span className="text-slate-500 font-normal ml-2">(Optional)</span>
              </label>
              <textarea
                value={writingStyleNotes}
                onChange={(e) => setWritingStyleNotes(e.target.value)}
                className="w-full h-24 px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all duration-200 resize-none cursor-text"
                placeholder="Example: Use short sentences. Avoid jargon. Include data points..."
              />
            </div>

            <div className="border-t border-slate-200 pt-6 mt-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Image Generation Settings
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                These settings help generate images that match your brand identity
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Visual Style Preference
                  </label>
                  <input
                    type="text"
                    value={visualStyle}
                    onChange={(e) => setVisualStyle(e.target.value)}
                    className="input-field"
                    placeholder="e.g., modern and clean, bold and colorful, minimalist..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Color Palette Description
                  </label>
                  <input
                    type="text"
                    value={colors}
                    onChange={(e) => setColors(e.target.value)}
                    className="input-field"
                    placeholder="e.g., vibrant blues and purples, earth tones, monochrome..."
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveBrand}
              disabled={saving}
              className="btn-primary w-full"
            >
              {saving ? "Saving..." : "Save Brand Profile"}
            </button>
          </div>
        </div>

        {/* Change Password */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Change Password
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Update your password to keep your account secure
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="input-field"
                placeholder="Enter current password"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="input-field"
                placeholder="Enter new password (min. 6 characters)"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input-field"
                placeholder="Confirm new password"
              />
            </div>

            <button
              onClick={handleChangePassword}
              disabled={changingPassword}
              className="btn-primary w-full"
            >
              {changingPassword ? "Changing Password..." : "Change Password"}
            </button>
          </div>
        </div>

        {/* Delete Account */}
        <div className="card border-red-200 bg-red-50">
          <h2 className="text-xl font-semibold text-red-900 mb-4">
            Delete Account
          </h2>
          <p className="text-sm text-red-700 mb-6">
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </p>

          <button
            onClick={handleDeleteAccount}
            className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
          >
            Delete My Account
          </button>
        </div>
      </motion.div>
    </div>
  );
}