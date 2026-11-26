import React from "react";

interface IconProps {
  className?: string;
  size?: number;
}

export function GithubIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function PythonIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className}>
      <path
        d="M63.5 8C38.2 8 39.8 19 39.8 19L39.8 30.5H64.2V34H26.3C26.3 34 8 31.9 8 57.3C8 82.6 24 81 24 81L33.6 81V67.5C33.6 67.5 33.1 51.3 49.3 51.3H73.2C73.2 51.3 88.5 51.3 88.5 36.3C88.5 21.3 88.8 8 63.5 8ZM51.8 18.2C54.9 18.2 57.4 20.7 57.4 23.8C57.4 26.9 54.9 29.4 51.8 29.4C48.7 29.4 46.2 26.9 46.2 23.8C46.2 20.7 48.7 18.2 51.8 18.2Z"
        fill="#3776AB"
      />
      <path
        d="M64.5 120C89.8 120 88.2 109 88.2 109L88.2 97.5H63.8V94H101.7C101.7 94 120 96.1 120 70.7C120 45.4 104 47 104 47L94.4 47V60.5C94.4 60.5 94.9 76.7 78.7 76.7H54.8C54.8 76.7 39.5 76.7 39.5 91.7C39.5 106.7 39.2 120 64.5 120ZM76.2 109.8C73.1 109.8 70.6 107.3 70.6 104.2C70.6 101.1 73.1 98.6 76.2 98.6C79.3 98.6 81.8 101.1 81.8 104.2C81.8 107.3 79.3 109.8 76.2 109.8Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

export function JavaIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className}>
      <rect width="128" height="128" rx="20" fill="#202228" />
      <text
        x="64"
        y="80"
        fontFamily="system-ui, sans-serif"
        fontSize="54"
        fontWeight="800"
        fill="#F89820"
        textAnchor="middle"
      >
        JS
      </text>
    </svg>
  );
}

export function FastAPIIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className}>
      <path
        d="M64 4C30.9 4 4 30.9 4 64C4 97.1 30.9 124 64 124C97.1 124 124 97.1 124 64C124 30.9 97.1 4 64 4ZM58.3 104.5L52.8 69.8H39.2L69.7 23.5L64.2 58.2H77.8L58.3 104.5Z"
        fill="#059669"
      />
      <path
        d="M69.7 23.5L39.2 69.8H52.8L58.3 104.5L77.8 58.2H64.2L69.7 23.5Z"
        fill="#10B981"
      />
    </svg>
  );
}

export function ReactIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className}>
      <ellipse cx="64" cy="64" rx="20" ry="52" stroke="#61DAFB" strokeWidth="6" transform="rotate(30 64 64)" />
      <ellipse cx="64" cy="64" rx="20" ry="52" stroke="#61DAFB" strokeWidth="6" transform="rotate(90 64 64)" />
      <ellipse cx="64" cy="64" rx="20" ry="52" stroke="#61DAFB" strokeWidth="6" transform="rotate(150 64 64)" />
      <circle cx="64" cy="64" r="10" fill="#61DAFB" />
    </svg>
  );
}

export function PostgreSQLIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className}>
      <rect width="128" height="128" rx="20" fill="#336791" />
      <path
        d="M64 24C44 24 34 38 34 56C34 78 46 96 64 96C82 96 94 78 94 56C94 38 84 24 64 24Z"
        stroke="#FFFFFF"
        strokeWidth="6"
        fill="none"
      />
      <path d="M48 64H80" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
      <path d="M64 42V86" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function GitIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className}>
      <path
        d="M123.6 57.6L70.4 4.4C67.4 1.4 62.4 1.4 59.4 4.4L48.2 15.6L62.4 29.8C65.6 28.8 69.3 29.5 71.9 32.1C74.6 34.8 75.3 38.6 74.1 41.8L87.7 55.4C90.9 54.2 94.7 54.9 97.4 57.6C101.4 61.6 101.4 68 97.4 72C93.4 76 87 76 83 72C80.3 69.3 79.6 65.5 80.8 62.3L68.4 49.9V77.7C69.6 78.7 70.6 80 71.2 81.6C72.8 85.8 71.4 90.7 67.8 93.4C64.2 96.1 59.1 96 55.8 93.1C52.5 90.2 51.7 85.2 53.8 81.3C54.7 79.7 56.1 78.4 57.7 77.6V49.1L45.4 61.4C44.2 60.2 40.4 59.5 37.7 62.2C33.7 66.2 33.7 72.6 37.7 76.6C41.7 80.6 48.1 80.6 52.1 76.6C54.8 73.9 55.5 70.1 54.3 66.9L66.7 54.5V47.5L52.5 33.3L4.4 81.4C1.4 84.4 1.4 89.4 4.4 92.4L57.6 145.6C60.6 148.6 65.6 148.6 68.6 145.6L123.6 90.6C126.6 87.6 126.6 82.6 123.6 79.6L123.6 57.6Z"
        fill="#F05032"
        transform="scale(0.8) translate(16, -10)"
      />
    </svg>
  );
}

export function TypeScriptIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className}>
      <rect width="128" height="128" rx="20" fill="#3178C6" />
      <path
        d="M36 44H68V56H56V94H44V56H36V44ZM74 74C74 66 80 62 88 62C95 62 101 65 104 69L96 76C94 74 91 72 88 72C85 72 84 74 84 76C84 78 86 80 90 82L94 84C102 88 105 92 105 98C105 106 99 110 90 110C81 110 75 106 72 100L80 94C82 98 86 100 90 100C93 100 95 98 95 96C95 94 93 92 88 90L84 88C78 85 74 81 74 74Z"
        fill="#FFFFFF"
        transform="translate(4, -8)"
      />
    </svg>
  );
}

export function DockerIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" className={className}>
      <rect width="128" height="128" rx="20" fill="#2496ED" />
      <g fill="#FFFFFF" transform="translate(14, 28) scale(0.78)">
        <rect x="36" y="24" width="14" height="14" rx="2" />
        <rect x="54" y="24" width="14" height="14" rx="2" />
        <rect x="72" y="24" width="14" height="14" rx="2" />
        <rect x="18" y="42" width="14" height="14" rx="2" />
        <rect x="36" y="42" width="14" height="14" rx="2" />
        <rect x="54" y="42" width="14" height="14" rx="2" />
        <rect x="72" y="42" width="14" height="14" rx="2" />
        <rect x="90" y="42" width="14" height="14" rx="2" />
        <path d="M120 46C116 46 112 48 110 52C102 52 96 56 94 62C72 62 58 76 56 92C78 92 102 88 116 72C122 72 126 68 128 62C124 60 120 62 120 62C120 54 116 46 120 46Z" />
      </g>
    </svg>
  );
}

export function VSCodeIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M17.5 2.5L7 11.2L2.5 8L1 9.5L5 13L1 16.5L2.5 18L7 14.8L17.5 23.5L23 20.8V5.2L17.5 2.5ZM17.5 7.8L9.5 13L17.5 18.2V7.8Z"
        fill="#007ACC"
      />
    </svg>
  );
}

export function AntigravityIcon({ className = "", size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="9" stroke="#2997FF" strokeWidth="1.5" />
      <path d="M12 3v6" stroke="#2997FF" />
      <path d="M12 15v6" stroke="#2997FF" />
      <path d="M3 12h6" stroke="#2997FF" />
      <path d="M15 12h6" stroke="#2997FF" />
      <circle cx="12" cy="12" r="3" fill="#2997FF" stroke="none" />
    </svg>
  );
}
