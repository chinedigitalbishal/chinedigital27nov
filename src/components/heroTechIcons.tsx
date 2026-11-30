import React from 'react';
import { PageRoute } from '../types';

export interface SyntaxSegment {
  text: string;
  color: string;
}

export type TechId =
  | 'wordpress'
  | 'shopify'
  | 'laravel'
  | 'react'
  | 'nodejs'
  | 'php'
  | 'aws'
  | 'javascript'
  | 'mysql';

export interface FloatingTechLogo {
  id: TechId;
  name: string;
  fileName: string;
  route: PageRoute;
  ctaLabel: string;
  brandColor: string;
  glow: string;
  border: string;
  surfaceBg: string;
  positionClass: string;
  sizeClass: string;
  floatDelay: string;
  visibilityClass: string;
  codeLines: SyntaxSegment[][];
  renderSvg: () => React.ReactNode;
}

const C_CYAN = '#18D5FF';
const C_PINK = '#F472B6';
const C_PURPLE = '#C084FC';
const C_GREEN = '#34D399';
const C_AMBER = '#FBBF24';
const C_BLUE = '#60A5FA';
const C_LIGHT = '#E2E8F0';
const C_DIM = '#94A3B8';

/**
 * Shared technology badge specifications & crisp brand SVGs reused across hero visuals.
 */
export const FLOATING_TECH_LOGOS: FloatingTechLogo[] = [
  {
    id: 'wordpress',
    name: 'WordPress',
    fileName: 'theme-seo.php',
    route: 'wordpress-website-development',
    ctaLabel: 'WordPress Dev',
    brandColor: '#21759B',
    glow: 'rgba(33, 117, 155, 0.62)',
    border: 'rgba(56, 189, 248, 0.6)',
    surfaceBg: 'linear-gradient(145deg, rgba(16, 52, 88, 0.94), rgba(8, 22, 46, 0.96))',
    positionClass: 'top-[12%] left-[3%] sm:top-[11%] sm:left-[5%] lg:top-[11%] lg:left-[4%]',
    sizeClass: 'w-11 h-11 sm:w-13 sm:h-13 lg:w-14 lg:h-14 -rotate-6',
    floatDelay: '0s',
    visibilityClass: 'flex',
    codeLines: [
      [{ text: '<?php', color: C_CYAN }, { text: ' // Custom WordPress Theme', color: C_DIM }],
      [{ text: 'add_action', color: C_GREEN }, { text: '(', color: C_LIGHT }, { text: "'wp_head'", color: C_AMBER }, { text: ', function () {', color: C_PINK }],
      [{ text: '  chine_local_schema(', color: C_BLUE }, { text: "'Gold Coast'", color: C_AMBER }, { text: ');', color: C_LIGHT }],
      [{ text: '  chine_preload_hero(', color: C_PURPLE }, { text: "['webp']", color: C_GREEN }, { text: ');', color: C_LIGHT }],
      [{ text: '});', color: C_LIGHT }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <circle cx="16" cy="16" r="14.5" fill="#21759B" />
        <circle cx="16" cy="16" r="12" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
        <path
          d="M6.4 16c0 3.7 2.1 6.9 5.2 8.5L7.4 12.9A9.6 9.6 0 0 0 6.4 16zm16.1-.5c0-1.2-.4-2.1-.8-2.7-.5-.8-1-1.5-1-2.3 0-.9.7-1.7 1.6-1.7h.1A9.6 9.6 0 0 0 8.5 11.4h.7c1.1 0 2.7-.1 2.7-.1.5 0 .6.8.1.8 0 0-.6.1-1.2.1l3.7 11 2.2-6.7-1.6-4.3c-.5 0-1-.1-1-.1-.5 0-.5-.8.1-.8 0 0 1.7.1 2.7.1 1.1 0 2.7-.1 2.7-.1.5 0 .6.8.1.8 0 0-.6.1-1.2.1l3.6 10.9 1-3.4c.5-1.4.8-2.5.8-3.5zm-6.3 1.4l-3 8.7a9.7 9.7 0 0 0 5.9-.2l-2.9-8.5zm8.3-4.9c.1.7.1 1.4.1 2.2 0 1.4-.3 2.9-1.1 4.8l-3 8.6a9.6 9.6 0 0 0 4-15.6z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'shopify',
    name: 'Shopify',
    fileName: 'checkout-flow.liquid',
    route: 'shopify-website-development',
    ctaLabel: 'Shopify Stores',
    brandColor: '#95BF47',
    glow: 'rgba(149, 191, 71, 0.6)',
    border: 'rgba(149, 191, 71, 0.65)',
    surfaceBg: 'linear-gradient(145deg, rgba(22, 56, 30, 0.94), rgba(10, 26, 18, 0.96))',
    positionClass: 'top-[3%] left-[20%] sm:top-[2%] sm:left-[19%] lg:top-[2%] lg:left-[18%]',
    sizeClass: 'w-11 h-11 sm:w-13 sm:h-13 lg:w-14 lg:h-14 -rotate-3',
    floatDelay: '0.7s',
    visibilityClass: 'flex',
    codeLines: [
      [{ text: '{% comment %} Shopify Plus Checkout {% endcomment %}', color: C_DIM }],
      [{ text: '{% assign ', color: C_PINK }, { text: 'bundle = ', color: C_LIGHT }, { text: 'product.metafields.chine', color: C_GREEN }, { text: ' %}', color: C_PINK }],
      [{ text: '<form ', color: C_CYAN }, { text: 'action=', color: C_BLUE }, { text: '"/cart/add"', color: C_AMBER }, { text: '>', color: C_CYAN }],
      [{ text: '  {% render ', color: C_PINK }, { text: "'express-pay'", color: C_AMBER }, { text: ', items: bundle %}', color: C_LIGHT }],
      [{ text: '</form>', color: C_CYAN }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <path
          d="M24.8 8.3c-.1-.2-.3-.3-.5-.3h-2.1c-.4-1.8-1.5-3.4-3.3-3.4-.2 0-.4 0-.6.1-.5-.6-1.2-.9-2-.9-2.5 0-3.8 3.1-4.2 4.7l-3.1 1c-.9.3-1 .3-1.1 1.2L5.2 26.8 21.5 29.8 27.6 28.4 24.8 8.3z"
          fill="#95BF47"
        />
        <path
          d="M24.3 8h-2.1c-.4-1.8-1.5-3.4-3.3-3.4v25.2l6.1-1.4L24.8 8.3c-.1-.2-.3-.3-.5-.3z"
          fill="#5E8E3E"
        />
        <path
          d="M16.7 14.3c-.5-.3-1.2-.5-1.9-.5-1.5 0-2.5.9-2.5 2.2 0 1.4 1.1 1.9 2.1 2.4.9.4 1.2.8 1.2 1.4 0 .7-.6 1.2-1.5 1.2-.9 0-1.7-.4-2.3-.9l-.8 1.8c.7.6 1.8 1 3 1 2.3 0 3.8-1.2 3.8-3.1 0-1.5-.9-2.2-2.2-2.8-.9-.4-1.2-.7-1.2-1.2 0-.5.4-.9 1.1-.9.7 0 1.3.2 1.8.5l.6-1.7z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'laravel',
    name: 'Laravel',
    fileName: 'web.php',
    route: 'php-website-development',
    ctaLabel: 'PHP & Laravel',
    brandColor: '#FF2D20',
    glow: 'rgba(255, 45, 32, 0.58)',
    border: 'rgba(255, 77, 65, 0.65)',
    surfaceBg: 'linear-gradient(145deg, rgba(72, 16, 26, 0.94), rgba(28, 10, 18, 0.96))',
    positionClass: 'top-[-2%] left-[40%] sm:top-[-2%] sm:left-[35%] lg:top-[-2%] lg:left-[33%]',
    sizeClass: 'w-12 h-12 sm:w-14 sm:h-14 lg:w-[60px] lg:h-[60px] -rotate-2',
    floatDelay: '1.3s',
    visibilityClass: 'flex',
    codeLines: [
      [{ text: '<?php', color: C_CYAN }],
      [{ text: 'use ', color: C_PINK }, { text: 'Illuminate\\Support\\Facades\\Route;', color: C_BLUE }],
      [{ text: 'Route', color: C_PURPLE }, { text: '::', color: C_DIM }, { text: 'get', color: C_GREEN }, { text: '(', color: C_LIGHT }, { text: "'/'", color: C_AMBER }, { text: ', ', color: C_LIGHT }, { text: 'function ', color: C_PINK }, { text: '() {', color: C_LIGHT }],
      [{ text: '  return ', color: C_PINK }, { text: 'view', color: C_CYAN }, { text: '(', color: C_LIGHT }, { text: "'welcome'", color: C_AMBER }, { text: ');', color: C_LIGHT }],
      [{ text: '});', color: C_LIGHT }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <path
          d="M6.2 7.5l5.4-2.8 5.4 2.8v6.2l-5.4 2.8-5.4-2.8V7.5zm12.8 8.3l4.9-2.5 4.9 2.5v5.6l-4.9 2.5-4.9-2.5v-5.6zm-7.4 2.9l5.4-2.8 5.4 2.8v5.8l-5.4 2.8-5.4-2.8v-5.8z"
          fill="none"
          stroke="#FF2D20"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'react',
    name: 'React',
    fileName: 'AppPlatform.tsx',
    route: 'website-development',
    ctaLabel: 'React Web Apps',
    brandColor: '#61DAFB',
    glow: 'rgba(97, 218, 251, 0.6)',
    border: 'rgba(97, 218, 251, 0.68)',
    surfaceBg: 'linear-gradient(145deg, rgba(12, 48, 76, 0.94), rgba(8, 20, 42, 0.96))',
    positionClass: 'top-[-1%] left-[60%] sm:top-[-2%] sm:left-[51%] lg:top-[-2%] lg:left-[49%]',
    sizeClass: 'w-12 h-12 sm:w-14 sm:h-14 lg:w-[60px] lg:h-[60px] rotate-2',
    floatDelay: '1.9s',
    visibilityClass: 'flex',
    codeLines: [
      [{ text: 'export function ', color: C_PINK }, { text: 'LaunchPlatform', color: C_GREEN }, { text: '() {', color: C_LIGHT }],
      [{ text: '  const [ready] = ', color: C_LIGHT }, { text: 'useState', color: C_CYAN }, { text: '(true);', color: C_AMBER }],
      [{ text: '  return ', color: C_PINK }, { text: '<ChineApp ', color: C_PURPLE }, { text: 'speed=', color: C_BLUE }, { text: '"edge" ', color: C_AMBER }, { text: '/>;', color: C_PURPLE }],
      [{ text: '}', color: C_LIGHT }],
      [{ text: '// React 19 · TypeScript · Core Web Vitals', color: C_DIM }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <circle cx="16" cy="16" r="2.7" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.7">
          <ellipse cx="16" cy="16" rx="12.6" ry="4.8" />
          <ellipse cx="16" cy="16" rx="12.6" ry="4.8" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12.6" ry="4.8" transform="rotate(120 16 16)" />
        </g>
      </svg>
    ),
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    fileName: 'api-server.mjs',
    route: 'api-integration',
    ctaLabel: 'API & Backend',
    brandColor: '#5FA04E',
    glow: 'rgba(95, 160, 78, 0.6)',
    border: 'rgba(118, 200, 92, 0.64)',
    surfaceBg: 'linear-gradient(145deg, rgba(18, 50, 24, 0.94), rgba(9, 22, 16, 0.96))',
    positionClass: 'top-[4%] right-[19%] sm:top-[2%] sm:right-[23%] lg:top-[2%] lg:right-[23%]',
    sizeClass: 'w-11 h-11 sm:w-13 sm:h-13 lg:w-14 lg:h-14 rotate-4',
    floatDelay: '2.4s',
    visibilityClass: 'hidden sm:flex',
    codeLines: [
      [{ text: 'import ', color: C_PINK }, { text: 'express ', color: C_LIGHT }, { text: 'from ', color: C_PINK }, { text: "'express';", color: C_AMBER }],
      [{ text: 'app.', color: C_LIGHT }, { text: 'post', color: C_GREEN }, { text: '(', color: C_LIGHT }, { text: "'/api/crm-sync'", color: C_AMBER }, { text: ', async (req, res) => {', color: C_BLUE }],
      [{ text: '  await ', color: C_PINK }, { text: 'syncWebhook', color: C_CYAN }, { text: '(req.body);', color: C_LIGHT }],
      [{ text: '  res.json({ synced: ', color: C_LIGHT }, { text: 'true', color: C_GREEN }, { text: ' });', color: C_LIGHT }],
      [{ text: '});', color: C_LIGHT }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <polygon
          points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5"
          fill="none"
          stroke="#5FA04E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <text
          x="16"
          y="20"
          textAnchor="middle"
          fill="#8CC84B"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    id: 'php',
    name: 'PHP',
    fileName: 'LeadController.php',
    route: 'php-website-development',
    ctaLabel: 'Custom PHP',
    brandColor: '#777BB4',
    glow: 'rgba(119, 123, 180, 0.64)',
    border: 'rgba(148, 154, 226, 0.68)',
    surfaceBg: 'linear-gradient(145deg, rgba(44, 42, 92, 0.94), rgba(18, 20, 52, 0.96))',
    positionClass: 'top-[10%] right-[3%] sm:top-[10%] sm:right-[9%] lg:top-[10%] lg:right-[10%]',
    sizeClass: 'w-11 h-11 sm:w-13 sm:h-13 lg:w-14 lg:h-14 rotate-6',
    floatDelay: '0.4s',
    visibilityClass: 'flex',
    codeLines: [
      [{ text: '<?php ', color: C_CYAN }, { text: 'declare(strict_types=1);', color: C_PURPLE }],
      [{ text: 'final class ', color: C_PINK }, { text: 'LeadController ', color: C_BLUE }, { text: '{', color: C_LIGHT }],
      [{ text: '  public function ', color: C_PINK }, { text: 'book', color: C_GREEN }, { text: '(array $in): array {', color: C_LIGHT }],
      [{ text: '    return [', color: C_PINK }, { text: "'ok'", color: C_AMBER }, { text: ' => true, ', color: C_GREEN }, { text: "'city'", color: C_AMBER }, { text: " => 'GC'];", color: C_AMBER }],
      [{ text: '  }', color: C_LIGHT }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="14" ry="9.2" fill="#777BB4" stroke="#C7CBEB" strokeWidth="1" />
        <text
          x="16"
          y="19.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="800"
          fontFamily="sans-serif"
          fontStyle="italic"
        >
          php
        </text>
      </svg>
    ),
  },
  {
    id: 'aws',
    name: 'AWS',
    fileName: 'cloud-edge.yml',
    route: 'website-hosting',
    ctaLabel: 'Cloud Hosting',
    brandColor: '#FF9900',
    glow: 'rgba(255, 153, 0, 0.56)',
    border: 'rgba(255, 153, 0, 0.65)',
    surfaceBg: 'linear-gradient(145deg, rgba(35, 47, 62, 0.96), rgba(15, 23, 36, 0.98))',
    positionClass: 'top-[22%] right-[0%] lg:top-[22%] lg:right-[0%]',
    sizeClass: 'w-11 h-11 sm:w-12 sm:h-12 lg:w-[54px] lg:h-[54px] rotate-6',
    floatDelay: '1.6s',
    visibilityClass: 'hidden md:flex',
    codeLines: [
      [{ text: 'service: ', color: C_PINK }, { text: 'chine-au-edge', color: C_AMBER }],
      [{ text: 'region:  ', color: C_PINK }, { text: 'ap-southeast-2', color: C_CYAN }],
      [{ text: 'cdn:     ', color: C_PINK }, { text: 'CloudFront + SSL', color: C_GREEN }],
      [{ text: 'backups: ', color: C_PINK }, { text: 'daily-encrypted', color: C_BLUE }],
      [{ text: '# Australian Low-Latency Delivery', color: C_DIM }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
        <text
          x="16"
          y="16.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.8"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          aws
        </text>
        <path
          d="M7 20.5c4.8 3.2 12.6 3.2 17.5.2"
          fill="none"
          stroke="#FF9900"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M22.2 18.8l3.1 1.6-1.4 3"
          fill="none"
          stroke="#FF9900"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    fileName: 'conversion.js',
    route: 'custom-software-development',
    ctaLabel: 'Custom Software',
    brandColor: '#F7DF1E',
    glow: 'rgba(247, 223, 30, 0.56)',
    border: 'rgba(247, 223, 30, 0.68)',
    surfaceBg: 'linear-gradient(145deg, rgba(64, 56, 12, 0.94), rgba(24, 22, 10, 0.96))',
    positionClass: 'top-[26%] left-[0%] lg:top-[25%] lg:left-[-1%]',
    sizeClass: 'w-10 h-10 lg:w-12 lg:h-12 -rotate-6',
    floatDelay: '2.9s',
    visibilityClass: 'hidden lg:flex',
    codeLines: [
      [{ text: 'export const ', color: C_PINK }, { text: 'trackQuote = ', color: C_CYAN }, { text: '(lead) => {', color: C_LIGHT }],
      [{ text: '  window.dataLayer.', color: C_BLUE }, { text: 'push', color: C_GREEN }, { text: '({', color: C_LIGHT }],
      [{ text: '    event: ', color: C_LIGHT }, { text: "'quote_submitted'", color: C_AMBER }, { text: ',', color: C_DIM }],
      [{ text: '    channel: lead.source,', color: C_PURPLE }],
      [{ text: '  });', color: C_LIGHT }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="4.5" fill="#F7DF1E" />
        <path
          d="M15.8 22.8c0 2.4-1.4 3.5-3.4 3.5-1.6 0-2.6-.8-3.1-1.9l1.8-1.1c.3.6.7 1.1 1.4 1.1.7 0 1.2-.3 1.2-1.6v-7.6h2.1v7.6zm6.5 3.5c-2.2 0-3.6-1-4.3-2.4l1.8-1.1c.5.8 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.8 1.2c-.4-.7-.9-1-1.7-1-.8 0-1.3.5-1.3 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4 3.5z"
          fill="#111827"
        />
      </svg>
    ),
  },
  {
    id: 'mysql',
    name: 'MySQL',
    fileName: 'enquiries.sql',
    route: 'crm-software-development',
    ctaLabel: 'CRM & Databases',
    brandColor: '#00758F',
    glow: 'rgba(0, 117, 143, 0.6)',
    border: 'rgba(0, 165, 198, 0.65)',
    surfaceBg: 'linear-gradient(145deg, rgba(8, 48, 66, 0.94), rgba(6, 22, 36, 0.96))',
    positionClass: 'bottom-[17%] right-[1%] lg:bottom-[19%] lg:right-[0%]',
    sizeClass: 'w-11 h-11 lg:w-12 lg:h-12 rotate-3',
    floatDelay: '1.1s',
    visibilityClass: 'hidden lg:flex',
    codeLines: [
      [{ text: 'SELECT ', color: C_PINK }, { text: 'channel, COUNT(*) ', color: C_CYAN }, { text: 'AS ', color: C_PINK }, { text: 'leads', color: C_GREEN }],
      [{ text: 'FROM ', color: C_PINK }, { text: 'client_enquiries', color: C_PURPLE }],
      [{ text: 'WHERE ', color: C_PINK }, { text: 'region = ', color: C_LIGHT }, { text: "'Gold Coast'", color: C_AMBER }],
      [{ text: 'GROUP BY ', color: C_PINK }, { text: 'channel', color: C_BLUE }],
      [{ text: 'ORDER BY ', color: C_PINK }, { text: 'leads DESC;', color: C_GREEN }],
    ],
    renderSvg: () => (
      <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
        <path
          d="M7 19.5c2.2-6 7-10.5 13-11 2.2-.2 4.2.5 5.4 1.9-1.8.2-3.2.8-4.4 2 1.1.8 1.8 2 2.2 3.5-1.6-.6-3.1-.7-4.7-.1-1.6.6-2.9 1.9-3.9 3.7H7z"
          fill="#00758F"
        />
        <text
          x="16"
          y="26.5"
          textAnchor="middle"
          fontSize="7.4"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          <tspan fill="#38BDF8">My</tspan>
          <tspan fill="#F29111">SQL</tspan>
        </text>
      </svg>
    ),
  },
];
