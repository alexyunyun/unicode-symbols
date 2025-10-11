import React from 'react';

type Props = {
  className?: string;
};

export default function LogoMark({ className }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      {/* 仅保留 U：细节化双层线条与顶端小短帽 */}
      {/* 顶端短帽，避免过于简单 */}
      <path d="M6 6h2.5 M15.5 6h2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      {/* 外层 U */}
      <path
        d="M6.5 6.5v7a5.5 5.5 0 0 0 11 0v-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 内层 U，形成双线层次 */}
      <path
        d="M8.5 7.5v5.5a3.5 3.5 0 0 0 7 0V7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}