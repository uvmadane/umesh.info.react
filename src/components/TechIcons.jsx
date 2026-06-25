import React from 'react';

export const JavaScriptIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
    <path d="M18.7 18.5c-.6 1-1.6 1.6-3 1.6-2 0-3-1.1-3.2-2.7h1.9c.1.7.5 1.1 1.3 1.1s1.1-.4 1.1-1.1v-5.2h1.9v5.3zm-6.2-1c-.3 1.5-1.5 2.6-3.5 2.6-2.2 0-3.6-1.3-3.6-3.5 0-2.3 1.4-3.6 3.6-3.6 1.8 0 3 .9 3.4 2.4h-1.9c-.3-.7-.7-1-1.5-1-.9 0-1.6.6-1.6 1.7s.7 1.7 1.6 1.7c.9 0 1.3-.4 1.5-1.2H12.5z" fill="#000000"/>
  </svg>
);

export const TypeScriptIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <rect width="24" height="24" rx="4" fill="#3178C6"/>
    <path d="M19 18.2h-2.1v-5.4h-1.8V11H19v7.2zm-5.2-4.1c-.3 1.1-1.2 1.8-2.4 1.8-1.3 0-2.1-.9-2.1-2.3s.8-2.3 2.1-2.3c1.2 0 1.9.7 2.2 1.8H11.5c-.2-.4-.5-.6-1-.6s-.9.3-.9.9.4.9.9.9c.5 0 .8-.2 1-.6h2.3z" fill="#FFFFFF"/>
  </svg>
);

export const HTML5Icon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <path d="M1.5 2h21l-1.9 19.3L12 24l-8.6-2.7L1.5 2z" fill="#E34F26"/>
    <path d="M12 3.8v16.4l6.4-1.8 1.4-14.6H12z" fill="#EF652A"/>
    <path d="M12 8.3H8.3l.2 2.3H12v2.3H8.8l.2 2.3 3 .8v-7.7zM12 13.8v-2.3h5.2l-.5 5-4.7 1.3v-4z" fill="#FFFFFF"/>
  </svg>
);

export const CSS3Icon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <path d="M1.5 2h21l-1.9 19.3L12 24l-8.6-2.7L1.5 2z" fill="#1572B6"/>
    <path d="M12 3.8v16.4l6.4-1.8 1.4-14.6H12z" fill="#33A9DC"/>
    <path d="M12 8.3H6.5l.4 4.6H12v-4.6zm0 6.9l-3.2-.8-.2-2.3H6.3l.4 4.6 5.3 1.5v-3z" fill="#FFFFFF"/>
    <path d="M12 8.3h5.5l-.5 5H12v-5zm0 6.9v-2.3h3l-.3 3-2.7.8z" fill="#EBEBEB"/>
  </svg>
);

export const SCSSIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <rect width="24" height="24" rx="4" fill="#CF649A"/>
    <path d="M12 5.5c-2.8 0-5 2.1-5 4.8 0 .8.2 1.6.7 2.2l-1.7 1.7c-.2.2-.2.6 0 .8.2.2.6.2.8 0l1.7-1.7c.6.5 1.4.7 2.2.7 2.8 0 5-2.1 5-4.8s-2.2-4.8-5-4.8zm0 7.8c-1.6 0-2.8-1.2-2.8-2.8s1.2-2.8 2.8-2.8 2.8 1.2 2.8 2.8-1.2 2.8-2.8 2.8z" fill="#FFFFFF"/>
  </svg>
);

export const JSONIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <rect width="24" height="24" rx="4" fill="#333333"/>
    <text x="50%" y="60%" fontStyle="normal" fontWeight="800" fontSize="10" textAnchor="middle" fill="#00FF00" fontFamily="monospace" dominantBaseline="middle">{`{ }`}</text>
  </svg>
);

export const ReactIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.2" {...props}>
    <rect width="24" height="24" rx="4" fill="#20232A" stroke="none"/>
    <ellipse cx="12" cy="12" rx="3" ry="8" transform="rotate(30 12 12)" />
    <ellipse cx="12" cy="12" rx="3" ry="8" transform="rotate(90 12 12)" />
    <ellipse cx="12" cy="12" rx="3" ry="8" transform="rotate(150 12 12)" />
    <circle cx="12" cy="12" r="1.2" fill="#61DAFB" stroke="none" />
  </svg>
);

export const NextJSIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <circle cx="12" cy="12" r="11" fill="#000000" stroke="#FFFFFF" strokeWidth="0.5"/>
    <path d="M18.2 19.5l-9.1-11.8h-1.6v8h1.4v-5.3l7.4 9.6c.6-.4 1.2-.9 1.9-.5z" fill="#FFFFFF"/>
    <rect x="15.5" y="7.7" width="1.4" height="8" fill="#FFFFFF"/>
  </svg>
);

export const AngularIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <path d="M1.5 6l10.5-5 10.5 5-2.2 13-8.3 5-8.3-5-2.2-13z" fill="#DD0031"/>
    <path d="M12 1l10.5 5-2.2 13L12 24V1z" fill="#C3002F"/>
    <path d="M12 4.2L6.3 16.8h2.5l1.2-3.1h4l1.2 3.1h2.5L12 4.2zm-1 7.2l1-2.4 1 2.4h-2z" fill="#FFFFFF"/>
  </svg>
);

export const BootstrapIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <rect width="24" height="24" rx="4" fill="#7952B3"/>
    <path d="M6.5 6h5.3c1.5 0 2.6.4 3.2 1.1s.9 1.7.9 2.8c0 1.2-.5 2.1-1.5 2.7 1.3.5 2 1.6 2 3.1 0 1.4-.5 2.4-1.4 3.1-.9.7-2.3 1.1-4.2 1.1H6.5V6zm2.3 2.1v3.4h3c.7 0 1.2-.1 1.5-.4s.4-.7.4-1.3c0-.6-.1-.9-.4-1.2s-.8-.5-1.5-.5h-3zm0 5.5v4.2h3.4c.8 0 1.3-.2 1.6-.5.3-.3.4-.8.4-1.4 0-1.3-.7-1.9-2-2.3h-3.4z" fill="#FFFFFF"/>
  </svg>
);

export const MaterialUIIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <path d="M12 2L2 7.7v11.5l10 5.7 10-5.7V7.7L12 2zm0 3.3l7 4v3.4l-7 4.1-7-4.1V9.3l7-4zm-5 7v1.8l5 2.9 5-2.9v-1.8l-5 2.9-5-2.9z" fill="#0081CB"/>
  </svg>
);

export const GitIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <path d="M22.9 11.2L12.8 1.1c-.4-.4-1.1-.4-1.5 0L8.8 3.5l3.1 3.1c.4-.2.8-.3 1.3-.2.6.1 1.1.5 1.3 1.1.4 1.1.1 2.2-.8 2.7v4.6c.4.2.7.5.9.9.4.9.1 2-.8 2.5s-2 .1-2.5-.8c-.3-.6-.3-1.2-.1-1.7v-4.7c-.5-.3-.8-.8-1-1.3l-3-3L2 11.2c-.4.4-.4 1.1 0 1.5l10.1 10.1c.4.4 1.1.4 1.5 0l9.3-9.3c.4-.4.4-1.1 0-1.5z" fill="#F05032"/>
  </svg>
);

export const PostmanIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <circle cx="12" cy="12" r="11" fill="#FF6C37"/>
    <path d="M18.3 8.3c-.4-.4-.9-.6-1.5-.6s-1.1.2-1.5.6l-2.8 2.8c-.3.3-.3.8 0 1.1.3.3.8.3 1.1 0l2.8-2.8c.1-.1.2-.2.4-.2s.3.1.4.2l.5.5c.2.2.2.5 0 .7l-4.5 4.5c-.3.3-.8.3-1.1 0l-1.5-1.5c-.3-.3-.8-.3-1.1 0s-.3.8 0 1.1l1.5 1.5c.9.9 2.4.9 3.3 0l4.5-4.5c.9-.9.9-2.4 0-3.3z" fill="#FFFFFF"/>
    <path d="M9.8 12.3c-.2.2-.5.2-.7 0l-.8-.8c-.2-.2-.2-.5 0-.7.2-.2.5-.2.7 0l.8.8c.2.2.2.5 0 .7z" fill="#FFFFFF"/>
  </svg>
);

export const RestAPIIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="3" width="20" height="7" rx="1.5" fill="#888888" fillOpacity="0.1" />
    <rect x="2" y="14" width="20" height="7" rx="1.5" fill="#888888" fillOpacity="0.1" />
    <line x1="6" y1="6.5" x2="6.01" y2="6.5" strokeWidth="3" />
    <line x1="6" y1="17.5" x2="6.01" y2="17.5" strokeWidth="3" />
    <path d="M20 10v4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const SQLServerIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="4" y="2" width="16" height="20" rx="3" fill="#888888" fillOpacity="0.1" />
    <ellipse cx="12" cy="6" rx="5" ry="1.8" />
    <path d="M7 6v6c0 1 .9 1.8 2 1.8h6c1.1 0 2-.8 2-1.8V6" />
    <path d="M7 12v6c0 1 .9 1.8 2 1.8h6c1.1 0 2-.8 2-1.8v-6" />
  </svg>
);

export const ElectronIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2B2E3A" strokeWidth="1.2" {...props}>
    <rect width="24" height="24" rx="4" fill="#2B2E3A" stroke="none"/>
    <ellipse cx="12" cy="12" rx="3" ry="9" transform="rotate(30 12 12)" stroke="#8DF" />
    <ellipse cx="12" cy="12" rx="3" ry="9" transform="rotate(90 12 12)" stroke="#8DF" />
    <ellipse cx="12" cy="12" rx="3" ry="9" transform="rotate(150 12 12)" stroke="#8DF" />
    <circle cx="12" cy="12" r="1.5" fill="#8DF" stroke="none" />
    <circle cx="12" cy="6" r="0.75" fill="#8DF" stroke="none" />
    <circle cx="17.2" cy="15" r="0.75" fill="#8DF" stroke="none" />
    <circle cx="6.8" cy="15" r="0.75" fill="#8DF" stroke="none" />
  </svg>
);

export const BrunoIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <rect width="24" height="24" rx="4" fill="#000000"/>
    <path d="M12 4.5c-4.1 0-7.5 3.4-7.5 7.5s3.4 7.5 7.5 7.5 7.5-3.4 7.5-7.5-3.4-7.5-7.5-7.5zm-3.5 6c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5.7-1.5 1.5-1.5zm7 0c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5.7-1.5 1.5-1.5zm-3.5 5c-1.8 0-3.2-1-3.8-2.4h7.6c-.6 1.4-2 2.4-3.8 2.4z" fill="#ECA919"/>
  </svg>
);

export const PostgreSqlIcon = ({ size = 32, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="none" {...props}>
    <rect width="24" height="24" rx="4" fill="#336791"/>
    <path d="M18.8 11.2c-.1-.5-.5-.9-1-.9h-1.3c.3-.9.4-1.9.4-2.8 0-1.7-.6-3.3-1.6-4.5-.3-.4-.8-.6-1.3-.4-.5.1-.9.6-.9 1.1v.2c0 1.2-.5 2.3-1.4 3.1-.7.6-1.6.9-2.5.9H7.6c-.6 0-1.1.5-1.1 1.1v5.6c0 .6.5 1.1 1.1 1.1h1.1c.3.9.8 1.8 1.5 2.5.9.9 2.1 1.4 3.4 1.4 2.8 0 5-2.2 5-5 .1-.9-.3-1.9-.8-2.8z" fill="#FFFFFF"/>
  </svg>
);
