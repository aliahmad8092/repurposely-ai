"use client";

interface UserAvatarProps {
  name: string;
  email?: string;
  avatarColor?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showTooltip?: boolean;
}

export default function UserAvatar({
  name,
  email,
  avatarColor = "from-blue-500 to-indigo-600",
  size = "md",
  showTooltip = false,
}: UserAvatarProps) {
  // Get first letter of name (or first letter of email if no name)
  const getInitial = () => {
    if (name && name.trim()) {
      return name.trim()[0].toUpperCase();
    }
    if (email) {
      return email[0].toUpperCase();
    }
    return "U";
  };

  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
    xl: "w-16 h-16 text-2xl",
  };

  const initial = getInitial();

  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${avatarColor} flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white transition-transform hover:scale-105`}
      title={showTooltip ? (name || email || "User") : undefined}
    >
      {initial}
    </div>
  );
}
