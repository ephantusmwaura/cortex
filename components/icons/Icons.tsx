import React from 'react'

interface IconProps {
  className?: string
  strokeWidth?: number
}

// Apple-style minimal SVG icons
export const Icons = {
  // Logo/Branding
  Logo: ({ className = 'w-6 h-6' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2 L20 6 L20 18 Q20 22 12 22 Q4 22 4 18 L4 6 Z" />
      <line x1="8" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="16" y2="14" />
    </svg>
  ),

  // Code Generation
  Sparkles: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2 L14 8 L20 10 L14 12 L12 18 L10 12 L4 10 L10 8 Z" />
    </svg>
  ),

  // Code Review / Eye
  Eye: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5C6 5 2 11 2 12 C2 13 6 19 12 19 C18 19 22 13 22 12 C22 11 18 5 12 5 Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),

  // Projects / Folder
  Folder: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 5 L4 3 L11 3 L13 5 L20 5 C21 5 22 6 22 7 L22 19 C22 20 21 21 20 21 L4 21 C3 21 2 20 2 19 L2 5 Z" />
    </svg>
  ),

  // Settings / Gear
  Settings: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1 L14 4 L14 5 C14 6 14.5 7 15.5 7.5 L17 7.5 L20 9 L20.5 10 C20.7 11 20.7 13 20.5 14 L20 15 L17 17.5 C15.5 18 14 19 14 20.5 L14 21 L12 23 L10 21 L10 20.5 C10 19 9 18 7.5 17.5 L4 15 L3.5 14 C3.3 13 3.3 11 3.5 10 L4 9 L7 7.5 C8.5 7 10 6 10 4.5 L10 4 Z" />
    </svg>
  ),

  // Download
  Download: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2 L12 14" />
      <path d="M6 10 L12 16 L18 10" />
      <line x1="3" y1="20" x2="21" y2="20" />
    </svg>
  ),

  // Copy / Clipboard
  Copy: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15 L5 5 C5 4 6 3 7 3 L15 3" />
    </svg>
  ),

  // Send / Arrow
  Send: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  ),

  // Alert / Warning Circle
  AlertCircle: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),

  // Check Circle / Checkmark
  CheckCircle: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08 V12 C22 16.42 18.42 20 14 20 C10.16 20 6.88 17.7 6.09 14.5" />
      <path d="M2 12 C2 7.58 5.58 4 10 4 C13.84 4 17.12 6.3 17.91 9.5" />
      <polyline points="2 4 2 10 8 10" />
      <polyline points="22 20 22 14 16 14" />
    </svg>
  ),

  // Code / Brackets
  Code: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),

  // Menu / Hamburger
  Menu: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),

  // X / Close
  X: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),

  // Loading Spinner (CSS-animated)
  Spinner: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={`${className} animate-spin`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" fill="none" />
      <path d="M12 2 A10 10 0 0 1 22 12" strokeDasharray="15.7" />
    </svg>
  ),

  // Dashboard / Grid
  Dashboard: ({ className = 'w-5 h-5' }: IconProps) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
}

export type IconName = keyof typeof Icons
