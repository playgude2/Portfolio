"use client";

interface IconProps {
  className?: string;
}

// --- Tech / Skill SVG Icons ---

function TypeScriptIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="2" fill="#3178C6" />
      <path d="M13.5 15.5v2.1c.3.2.7.3 1.2.4.4.1.9.1 1.4.1.5 0 .9-.1 1.3-.2.4-.1.7-.3 1-.6.3-.2.5-.5.6-.9.2-.3.2-.7.2-1.2 0-.3-.1-.6-.2-.9-.1-.3-.3-.5-.5-.7-.2-.2-.5-.4-.8-.6-.3-.2-.6-.3-1-.5-.3-.1-.5-.2-.7-.3-.2-.1-.4-.2-.5-.3-.1-.1-.2-.2-.3-.4-.1-.1-.1-.3-.1-.4 0-.2 0-.3.1-.4.1-.1.2-.2.3-.3.1-.1.3-.1.4-.2.2 0 .3-.1.5-.1.2 0 .4 0 .5.1.2 0 .3.1.5.2.2.1.3.1.4.2.1.1.3.2.4.3v-1.9c-.3-.1-.6-.2-1-.3-.4-.1-.8-.1-1.3-.1s-.9.1-1.3.2c-.4.1-.7.3-1 .5-.3.2-.5.5-.7.8-.2.3-.2.7-.2 1.1 0 .6.2 1.1.5 1.5.4.4.9.7 1.6 1 .3.1.5.2.8.3.2.1.4.2.6.3.2.1.3.2.4.4.1.1.1.3.1.5 0 .1 0 .3-.1.4-.1.1-.2.2-.3.3-.1.1-.3.1-.4.2-.2 0-.4.1-.6.1-.4 0-.8-.1-1.2-.3-.4-.2-.7-.4-1-.7zM11 11.2H7v1.5h1.5V19H10v-6.3h1V11.2z" fill="white" />
    </svg>
  );
}

function JavaScriptIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="2" fill="#F7DF1E" />
      <path d="M6 18l1.5-1c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2V11h1.8v5.7c0 2-1.2 2.8-2.8 2.8-.8 0-1.4-.2-2-1zm5.3-.5l1.5-1c.4.6.9 1.1 1.8 1.1.8 0 1.3-.4 1.3-.9 0-.6-.5-1-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.8 0-1.4 1.1-2.5 2.7-2.5 1.2 0 2 .4 2.6 1.5l-1.4.9c-.3-.6-.7-.8-1.2-.8-.5 0-.9.3-.9.8 0 .5.3.7 1.1 1l.5.2c1.6.7 2.6 1.4 2.6 3 0 1.7-1.3 2.6-3.1 2.6-1.2 0-2.3-.4-3-1.5z" fill="#323330" />
    </svg>
  );
}

function PythonIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M11.9 2c-2.7 0-4.5.6-4.5 2v1.5h4.5v.5H5.5C3.5 6 2 7.5 2 10s1.5 4 3.5 4h2v-2c0-1.5 1.3-3 3-3h4c1.5 0 2.5-1 2.5-2.5V4c0-1.4-2-2-5.1-2zm-2.4 1.5c.5 0 1 .4 1 1s-.5 1-1 1-1-.4-1-1 .5-1 1-1z" fill="#3776AB" />
      <path d="M12.1 22c2.7 0 4.5-.6 4.5-2v-1.5h-4.5v-.5h6.4c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4h-2v2c0 1.5-1.3 3-3 3h-4c-1.5 0-2.5 1-2.5 2.5V20c0 1.4 2 2 5.1 2zm2.4-1.5c-.5 0-1-.4-1-1s.5-1 1-1 1 .4 1 1-.5 1-1 1z" fill="#FFD43B" />
    </svg>
  );
}

function NodeIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.2L18.8 7.9v8.2L12 19.8l-6.8-3.7V7.9L12 4.2z" fill="#339933" />
      <path d="M12 6L7 8.9v5.2l5 2.9 5-2.9V8.9L12 6z" fill="#339933" />
    </svg>
  );
}

function NestIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" fill="#E0234E" />
      <path d="M14 7.5c-.8 0-1.3.4-1.5.8-.3-.1-.6 0-.9.2-.2.2-.3.4-.3.7 0 0-1 .3-1.5 1.3-.5 1-.2 2.3-.2 2.3l-.3.3c-.4.5-.4 1.2-.2 1.8.2.5.6.8 1.1.9.1.7.5 1.4 1.2 1.7.8.4 1.7.2 2.3-.3.5.3 1.2.3 1.7 0 .5-.3.8-.8.8-1.4.5-.2.9-.6 1-1.2.2-.6 0-1.3-.4-1.7.2-.5.2-1.1 0-1.6-.3-.5-.8-.8-1.3-.9 0-.6-.3-1.1-.8-1.4-.3-.3-.7-.5-1.1-.5z" fill="white" />
    </svg>
  );
}

function ReactIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.5" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1" fill="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1" fill="none" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1" fill="none" transform="rotate(-60 12 12)" />
    </svg>
  );
}

function NextIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="M10 8v8l6-4-6-4z" fill="white" className="dark:fill-black" />
    </svg>
  );
}

function DockerIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M13 3h2v2h-2zM10 3h2v2h-2zM7 3h2v2h-2zM4 5h2v2H4zM7 5h2v2H7zM10 5h2v2h-2zM13 5h2v2h-2zM16 5h2v2h-2zM7 7h2v2H7zM10 7h2v2h-2zM13 7h2v2h-2z" fill="#2496ED" />
      <path d="M22 9.5c-.4-.3-1.3-.5-2-.3-.1-.8-.5-1.4-1.1-2l-.4-.3-.3.4c-.4.5-.5 1.3-.5 1.9.1.6.3 1.2.7 1.6-.3.2-.7.3-1 .4-.5.1-1 .2-1.5.2H1l-.1.5c-.1 1.2.1 2.4.5 3.5.5 1.2 1.2 2.1 2.2 2.7 1.2.7 3.1 1 5 .8 1-.1 2-.3 2.9-.7 1-.4 1.9-1 2.7-1.8.7-.7 1.3-1.6 1.7-2.5.5 0 1.5 0 2-.7.1-.1.1-.2.2-.3l.1-.3-.3-.2z" fill="#2496ED" />
    </svg>
  );
}

function AWSIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M7.2 13.4c0 .3 0 .5.1.7.1.2.2.4.3.6l.1.2-.1.1c-.2.1-.3.2-.5.3l-.3.1-.1-.1c-.1-.2-.3-.4-.3-.5L6 15.4c-.6.7-1.5 1.1-2.6 1.1-.7 0-1.3-.2-1.8-.6-.4-.4-.7-.9-.7-1.6 0-.7.3-1.3.8-1.7.5-.4 1.2-.6 2.2-.6.3 0 .6 0 1 .1v-.4c0-.6-.1-1.1-.4-1.3-.3-.3-.7-.4-1.4-.4-.3 0-.6 0-.9.1-.3.1-.6.2-.9.3l-.2-.6c.3-.2.7-.3 1-.4.4-.1.7-.2 1.1-.2.9 0 1.5.2 1.9.6.4.4.6 1 .6 1.9v2.5zM3.8 14.8c.3 0 .6-.1.9-.2.3-.2.6-.4.7-.7.1-.2.1-.3.1-.5V13c-.3-.1-.6-.1-1-.1-.6 0-1 .1-1.3.3-.3.2-.5.5-.5.9 0 .3.1.6.3.8.2.1.5.2.8.2z" fill="#FF9900" />
      <path d="M10.9 15.7h-.8l-.1-.3V10l.1-.3h.7l.1.6c.5-.6 1.1-.9 1.9-.9.6 0 1.1.2 1.5.7.4.5.5 1.1.5 1.9s-.2 1.4-.5 1.9c-.4.5-.9.7-1.5.7-.4 0-.7-.1-1-.2-.3-.2-.5-.4-.7-.6l-.1.2v1.7zm2-2.3c.3-.3.4-.8.4-1.4 0-.6-.1-1.1-.4-1.4-.3-.3-.6-.5-1.1-.5-.3 0-.6.1-.8.2-.2.2-.4.4-.5.7v2.1c.1.3.3.5.5.6.2.2.5.2.8.2.4 0 .7-.2 1.1-.5z" fill="#FF9900" />
      <path d="M20.2 15.7c-.3 0-.5-.1-.5-.4l-1-3.8-1 3.8c0 .3-.2.4-.5.4h-.6c-.3 0-.5-.1-.5-.4l-1.4-5.4.1-.1h.8l.1.1 1 4.3 1-4.3c0-.1.2-.1.4-.1h.5c.3 0 .4.1.4.3l1.1 4.2 1-4.2c0-.1.1-.2.2-.2h.7l.1.1-1.4 5.4c0 .3-.2.4-.5.4h-.5z" fill="#FF9900" />
      <path d="M21 18c-2.5 1.8-6 2.8-9.1 2.8-4.3 0-8.2-1.6-11.1-4.2-.2-.2 0-.5.3-.3 3.2 1.8 7.1 2.9 11.1 2.9 2.7 0 5.7-.6 8.5-1.7.4-.2.8.3.3.5z" fill="#FF9900" />
      <path d="M22 16.8c-.3-.4-2-.2-2.8-.1-.2 0-.3-.2-.1-.3 1.4-1 3.6-.7 3.9-.4.3.4-.1 2.8-1.4 3.9-.2.2-.4.1-.3-.1.3-.7.9-2.4.7-3z" fill="#FF9900" />
    </svg>
  );
}

function GCPIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M15.6 8.4h.5l1.5-1.5.1-.6c-1.4-1.3-3.3-2-5.3-1.9-3.3.1-6.1 2.4-6.8 5.6l.5-.1 3-.5.2-.2c.7-1.4 2.2-2.3 3.8-2.3.9 0 1.8.3 2.5.8v.7z" fill="#EA4335" />
      <path d="M19.6 10c-.3-1.1-.8-2.1-1.6-3l-2.5 2.5c.6.5 1 1.4 1 2.3v.3c.9 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5H12l-.3.3v2l.3.3h4.5c2.5 0 4.5-2 4.5-4.5 0-1.4-.6-2.6-1.4-3.2z" fill="#4285F4" />
      <path d="M7.5 17.7h4.5v-3H7.5c-.2 0-.5-.1-.7-.2L6 15l-1.5 1.5-.3.5c.9.5 2 .7 3.3.7z" fill="#34A853" />
      <path d="M7.5 8.8c-2.5.1-4.4 2.2-4.3 4.7 0 1.3.6 2.5 1.5 3.3l2.5-2.5c-.5-.3-.8-.8-.8-1.4 0-.9.7-1.5 1.5-1.5.6 0 1.1.3 1.4.8l2.5-2.5C10.7 9.2 9.2 8.7 7.5 8.8z" fill="#FBBC05" />
    </svg>
  );
}

function PostgreSQLIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M17.1 3.3c-1-.5-2.2-.8-3.5-.8-1.5 0-2.8.4-3.8 1.1-.5-.2-1-.3-1.6-.3-2.6 0-4.7 2.1-4.7 4.7 0 .4.1.8.1 1.2C2.6 10 2 11.3 2 12.8c0 2.5 1.8 4.5 4 4.7h.1c.1 1.5.7 2.8 1.7 3.8l.1.1h.2c.9 0 1.7-.5 2.3-1.4.3.1.6.1.9.1 1.8 0 3.3-.8 4.2-2 .3.1.6.1.9.1 2.5 0 4.7-2.5 4.7-5.7 0-1.1-.3-2.1-.7-3 .2-.6.3-1.2.3-1.8 0-2.3-1.5-4.1-3.6-4.4z" fill="#336791" />
      <path d="M16.5 5c-1.5-.1-2.7.3-3.4 1.1-.8-.4-1.8-.7-2.8-.7-2 0-3.5 1.2-3.5 2.8 0 .5.1.9.3 1.3-1 .7-1.6 1.8-1.6 3 0 2 1.5 3 3 3h.5c.3 1 1 2 2 2.5-.3.7-.9 1.2-1.5 1.2-.8 0-1.3-1-1.5-2l-.3.1c-.8-.6-1.3-1.6-1.3-2.7l-.3-.1c-1.5-.3-2.6-1.5-2.6-3 0-1.2.6-2.3 1.6-2.9L5 7.3c0-2 1.7-3.5 3.8-3.5.7 0 1.3.2 1.9.5C11.4 3.6 12.6 3 14 3c1.2 0 2.3.3 3.2.8 1.5.3 2.5 1.5 2.5 3 0 .5-.1 1.1-.3 1.6.4.7.6 1.6.6 2.5 0 2.7-1.7 4.5-3.5 4.5h-.3c-.7 1.2-2 1.9-3.5 1.9-.4 0-.7-.1-1-.2-.5.7-1.1 1.2-1.8 1.2-.5 0-1-.4-1.3-1-.2-.5-.3-1-.3-1.6" fill="white" opacity="0.3" />
    </svg>
  );
}

function MongoDBIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12.5 2.1l-.4 1c-.1.1-.2.3-.4.5-.5.6-1 1.3-1.4 2.1-.7 1.3-1.3 2.7-1.5 4.2-.2 1.3-.1 2.5.3 3.7.3.7.7 1.4 1.1 2 .2.3.5.6.7.9.1.1.1.2.1.3l-.3 3c0 .1 0 .2.1.2h.9c0-.1.1-.1.1-.2l-.2-2.8c0-.1 0-.3.1-.4.5-.5.9-1.1 1.3-1.7.5-.9.8-1.8.9-2.9.1-1.3-.1-2.5-.6-3.7-.5-1.1-1.1-2.1-1.8-3.1-.2-.3-.5-.7-.7-1-.1-.2-.2-.3-.3-.5l-.4-.6z" fill="#00ED64" />
    </svg>
  );
}

function RedisIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 3L2 8l10 5 10-5L12 3z" fill="#D82C20" />
      <path d="M2 12l10 5 10-5" stroke="#D82C20" strokeWidth="2" fill="none" />
      <path d="M2 16l10 5 10-5" stroke="#D82C20" strokeWidth="2" fill="none" />
    </svg>
  );
}

function HTMLIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M4 2l1.5 17L12 22l6.5-3L20 2H4zm13.1 5H8.4l.2 2.5h8.3l-.7 7.5L12 18.5l-4.2-1.5-.3-3.5h2.4l.2 1.8 1.9.5 1.9-.5.2-2.3H7.8L7.1 5h9.8l-.8 2z" fill="#E44D26" />
    </svg>
  );
}

function CSSIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M4 2l1.5 17L12 22l6.5-3L20 2H4zm13.1 5l-.2 2.5H9.2l.2 2.5h7.5l-.7 7.5L12 18.5l-4.2-1.5-.3-3.5h2.4l.2 1.8 1.9.5 1.9-.5.2-2.3H7.8L7.1 5h9.8l.2 2z" fill="#1572B6" />
    </svg>
  );
}

function ExpressIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L14.392 12l5.022 6.588zm-13.584.556A6.413 6.413 0 010 12.812C0 8.497 2.728 6.3 6.09 6.3c1.96 0 3.406.588 4.453 1.62l-1.6 1.863c-.744-.744-1.68-1.14-2.772-1.14-2.076 0-3.576 1.62-3.576 4.164 0 2.544 1.404 4.236 3.456 4.236 1.236 0 2.1-.528 2.82-1.344l1.608 1.656c-1.14 1.32-2.688 1.932-4.44 1.932l-.033-.143z" />
    </svg>
  );
}

function FastAPIIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" fill="#009688" />
      <path d="M12.8 6H10l-1.3 5.2h2.5L10 18l6-8.5h-3L14 6h-1.2z" fill="white" />
    </svg>
  );
}

function EthereumIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2l-7 10.5L12 16l7-3.5L12 2z" fill="#627EEA" />
      <path d="M5 12.5L12 22l7-9.5L12 16l-7-3.5z" fill="#627EEA" opacity="0.7" />
    </svg>
  );
}

function GitHubActionsIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M10.875 12a1.875 1.875 0 1 1 3.75 0 1.875 1.875 0 0 1-3.75 0zM3.375 12a1.875 1.875 0 1 1 3.75 0 1.875 1.875 0 0 1-3.75 0zm13.5 0a1.875 1.875 0 1 1 3.75 0 1.875 1.875 0 0 1-3.75 0z" />
    </svg>
  );
}

function MySQLIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" fill="#00618A" />
      <path d="M8 8h2v8H8V8zm6 0h2v8h-2V8z" fill="white" />
    </svg>
  );
}

function PrismaIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.8 18.4L13.2 2.5c-.4-.8-1.6-.8-2.1 0L2.2 18.4c-.4.7.1 1.6.9 1.6h17.7c.9 0 1.4-.9 1-1.6zM12 6l7 12H5l7-12z" />
    </svg>
  );
}

function PlaywrightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="#2EAD33" />
      <path d="M8 8l8 4-8 4V8z" fill="white" />
    </svg>
  );
}

function JestIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M22 7.5L14 2h-4L2 7.5v3L12 16l10-5.5v-3z" fill="#C21325" />
      <circle cx="12" cy="18" r="3" fill="#C21325" />
    </svg>
  );
}

function HyperledgerIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#2F3134" />
      <path d="M7 7h4v4H7V7zm6 0h4v4h-4V7zm-6 6h4v4H7v-4zm6 0h4v4h-4v-4z" fill="white" opacity="0.8" />
    </svg>
  );
}

function IPFSIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" fill="#65C2CB" />
      <path d="M12 8l-4 2.5v5L12 18l4-2.5v-5L12 8z" fill="white" opacity="0.5" />
    </svg>
  );
}

// --- Skill Icon Map ---
export const skillIconMap: Record<string, React.ComponentType<IconProps>> = {
  "TypeScript": TypeScriptIcon,
  "JavaScript": JavaScriptIcon,
  "Python": PythonIcon,
  "Node.js": NodeIcon,
  "NestJS": NestIcon,
  "Express.js": ExpressIcon,
  "FastAPI": FastAPIIcon,
  "React.js": ReactIcon,
  "Next.js": NextIcon,
  "HTML5": HTMLIcon,
  "CSS3": CSSIcon,
  "PostgreSQL": PostgreSQLIcon,
  "MongoDB": MongoDBIcon,
  "MySQL": MySQLIcon,
  "Redis": RedisIcon,
  "Prisma ORM": PrismaIcon,
  "Docker": DockerIcon,
  "AWS (EC2, S3)": AWSIcon,
  "GCP": GCPIcon,
  "GitHub Actions": GitHubActionsIcon,
  "Hyperledger Indy": HyperledgerIcon,
  "Ethereum": EthereumIcon,
  "IPFS": IPFSIcon,
  "Playwright": PlaywrightIcon,
  "Jest": JestIcon,
};

// --- Company Logos ---
export function CompanyLogo({ company }: { company: string }) {
  switch (company) {
    case "Information Data Systems (IDS)":
      return (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-xs">
          IDS
        </div>
      );
    case "Soulverse":
      return (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L9 9H2l6 4.5L5.5 21 12 16.5 18.5 21 16 13.5 22 9h-7L12 2z" />
          </svg>
        </div>
      );
    case "AyanWorks Technology Solutions Pvt. Ltd":
      return (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
          AW
        </div>
      );
    case "Freelance":
      return (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <path d="M7 20h10M9 17v3m6-3v3" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M9 9h6m-6 3h4" />
          </svg>
        </div>
      );
  }
}

// --- University Logos ---
export function UniversityLogo({ institution }: { institution: string }) {
  if (institution.includes("Cardiff")) {
    return (
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center p-1">
        <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 3L4 8v2h16V8l-8-5z" fill="currentColor" />
          <rect x="5" y="11" width="2" height="7" fill="currentColor" />
          <rect x="9" y="11" width="2" height="7" fill="currentColor" />
          <rect x="13" y="11" width="2" height="7" fill="currentColor" />
          <rect x="17" y="11" width="2" height="7" fill="currentColor" />
          <rect x="3" y="18" width="18" height="2" rx="0.5" fill="currentColor" />
        </svg>
      </div>
    );
  }
  // Pune University
  return (
    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center p-1">
      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3l-8 4.5v2h16v-2L12 3z" fill="currentColor" />
        <rect x="6" y="10" width="12" height="1" fill="currentColor" />
        <rect x="7" y="12" width="2" height="5" fill="currentColor" />
        <rect x="11" y="12" width="2" height="5" fill="currentColor" />
        <rect x="15" y="12" width="2" height="5" fill="currentColor" />
        <rect x="5" y="17" width="14" height="2" rx="0.5" fill="currentColor" />
        <circle cx="12" cy="6" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}
