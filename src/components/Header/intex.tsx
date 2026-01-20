'use client';

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const buttonClasses =
    "px-5 md:px-6 lg:px-7 py-2.5 md:py-3 font-medium tracking-wide transition-all duration-300 ease-out transform-gpu relative focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C2A537]/50";

  const primaryButton = `${buttonClasses} rounded-xl
    bg-gradient-to-br from-[#FFE17D] via-[#D4B547] to-[#B8941F]
    text-black/90
    border border-[#C2A537]/20
    shadow-[0_8px_16px_-2px_rgba(194,165,55,0.2),inset_0_-4px_8px_rgba(0,0,0,0.1),inset_0_2px_4px_rgba(255,255,255,0.1)]
    hover:shadow-[0_16px_32px_-4px_rgba(194,165,55,0.3),inset_0_-4px_8px_rgba(0,0,0,0.1),inset_0_2px_4px_rgba(255,255,255,0.1)]
    hover:-translate-y-1 active:translate-y-0.5
    hover:scale-[1.02] active:scale-[0.98]
    backdrop-blur-sm
    ring-offset-2`;

  const secondaryButton = `${buttonClasses} rounded-lg
    bg-gradient-to-br from-black/5 via-black/10 to-black/20
    text-[#E6D9A7] hover:text-[#FFE17D]
    border border-[#C2A537]/10
    shadow-[0_4px_12px_-2px_rgba(0,0,0,0.2),inset_0_-2px_4px_rgba(0,0,0,0.1),inset_0_1px_2px_rgba(255,255,255,0.05)]
    hover:shadow-[0_8px_24px_-4px_rgba(194,165,55,0.15),inset_0_-2px_4px_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(255,255,255,0.1)]
    hover:-translate-y-0.5 active:translate-y-0
    hover:scale-[1.01] active:scale-[0.99]
    hover:bg-gradient-to-br hover:from-black/10 hover:via-black/15 hover:to-black/25
    backdrop-blur-md`;

  return (
    <header
      className={clsx(
        "flex w-full min-w-full items-center justify-between",
        "px-4 py-3 sm:px-6 sm:py-4",
        "bg-linear-to-br from-black/95 via-black/85 to-black/75",
        "border-b border-[#C2A537]/10",
        "shadow-[0_4px_24px_-6px_rgba(0,0,0,0.5),inset_0_1px_2px_rgba(255,255,255,0.1)]",
        "backdrop-blur-xl backdrop-saturate-150",
        "fixed top-0 right-0 left-0 z-50",
        "h-16 sm:h-20",
      )}
    >
      {/* Logo */}
      <div className="cursor-pointer">
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="Logo JM Fitness Studio"
            width={120}
            height={300}
            priority
            className="drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
          />
        </Link>
      </div>

      <nav className="relative">
        {/* Botão de menu mobile */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-xl border border-[#C2A537]/20 bg-linear-to-br from-[#C2A537]/10 via-[#C2A537]/5 to-[#C2A537]/10 p-3 shadow-[0_4px_12px_-2px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_8px_24px_-4px_rgba(194,165,55,0.2),inset_0_1px_2px_rgba(255,255,255,0.2)] md:hidden"
          aria-label="Menu"
        >
          <div className="relative flex h-6 w-6 flex-col items-center justify-center">
            {/* Ícone de Halter */}
            <svg
              width="26"
              height="26"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-gray-300"
            >
              <defs>
                <linearGradient
                  id="metalGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#E5E7EB" />
                  <stop offset="50%" stopColor="#9CA3AF" />
                  <stop offset="100%" stopColor="#6B7280" />
                </linearGradient>
              </defs>

              <g fill="url(#metalGradient)">
                <rect x="10" y="15" width="12" height="2.5" rx="1.25" />
                <rect x="10.5" y="15.3" width="11" height="0.8" rx="0.4" />
                <rect x="9" y="14.5" width="2" height="3.5" rx="1" />
                <rect x="21" y="14.5" width="2" height="3.5" rx="1" />
                <ellipse cx="7" cy="16.25" rx="4" ry="5.5" />
                <ellipse cx="7" cy="16.25" rx="3.2" ry="4.7" />
                <circle
                  cx="7"
                  cy="16.25"
                  r="1.8"
                  fill="none"
                  stroke="rgba(0,0,0,0.2)"
                  strokeWidth="0.3"
                />
                <ellipse cx="4.5" cy="16.25" rx="2.5" ry="4" />
                <ellipse cx="4.5" cy="16.25" rx="2" ry="3.3" />
                <ellipse cx="25" cy="16.25" rx="4" ry="5.5" />
                <ellipse cx="25" cy="16.25" rx="3.2" ry="4.7" />
                <circle
                  cx="25"
                  cy="16.25"
                  r="1.8"
                  fill="none"
                  stroke="rgba(0,0,0,0.2)"
                  strokeWidth="0.3"
                />
                <ellipse cx="27.5" cy="16.25" rx="2.5" ry="4" />
                <ellipse cx="27.5" cy="16.25" rx="2" ry="3.3" />
              </g>
            </svg>
          </div>
        </button>

        {/* Menu desktop */}
        <ul className="hidden items-center space-x-3 md:flex lg:space-x-4">
          <li>
            <Link href="/" className={secondaryButton}>
              Início
            </Link>
          </li>
          <li>
            <Link href="/users" className={secondaryButton}>
              Área do Aluno
            </Link>
          </li>
          <li>
            <Link href="/plans" className={secondaryButton}>
              Planos
            </Link>
          </li>
          <li>
            <Link href="/events" className={secondaryButton}>
              Eventos
            </Link>
          </li>
          <li>
            <Link href="/contacts" className={secondaryButton}>
              Contato
            </Link>
          </li>
        </ul>

        {/* Menu mobile dropdown */}
        {isMenuOpen && (
          <div className="absolute top-16 right-0 min-w-[220px] rounded-2xl border-2 border-[#C2A537]/40 bg-black/98 p-6 shadow-2xl shadow-[#C2A537]/30 backdrop-blur-xl md:hidden">
            <ul className="space-y-4">
              <li>
                <Link
                  href="/"
                  className={`${secondaryButton} block w-full text-center`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                    </svg>
                    <span>Início</span>
                  </div>
                </Link>
              </li>
              <li>
                <Link
                  href="/users"
                  className={`${secondaryButton} block w-full text-center`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 4V2H9V4L3 7V9H5V20H19V9H21ZM7 9H17V18H7V9Z" />
                    </svg>
                    <span>Área do Aluno</span>
                  </div>
                </Link>
              </li>
              <li>
                <Link
                  href="/plans"
                  className={`${secondaryButton} block w-full text-center`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span>Planos</span>
                  </div>
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className={`${secondaryButton} block w-full text-center`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19 4h-3.5l-1-1h-5l-1 1H5c-1.1 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V6h14v14zM9 11h6v2H9z" />
                    </svg>
                    <span>Eventos</span>
                  </div>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`${secondaryButton} block w-full text-center`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    <span>Contato</span>
                  </div>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
