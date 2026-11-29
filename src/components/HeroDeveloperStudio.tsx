import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BarChart3, Code2, Palette, TrendingUp } from 'lucide-react';
import { PageRoute } from '../types';
import developerCutoutPng from '../assets/images/hero_dev_macbook_cutout.webp';

interface HeroDeveloperStudioProps {
  onNavigate: (route: PageRoute) => void;
}

interface SyntaxSegment {
  text: string;
  color: string;
}

type TechId =
  | 'wordpress'
  | 'shopify'
  | 'laravel'
  | 'react'
  | 'nodejs'
  | 'php'
  | 'aws'
  | 'javascript'
  | 'mysql';

interface FloatingTechLogo {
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
 * All 9 requested technology platforms in genuine original brand colours,
 * wired interactively to the live Web Development IDE behind the developer.
 */
const FLOATING_TECH_LOGOS: FloatingTechLogo[] = [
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

const DESIGN_PALETTES = [
  { id: 'magenta', hex: '#EC4899', grad: 'from-[#3B82F6] via-[#8B5CF6] to-[#EC4899]' },
  { id: 'coral', hex: '#F97316', grad: 'from-[#EC4899] via-[#F97316] to-[#FBBF24]' },
  { id: 'cyan', hex: '#18D5FF', grad: 'from-[#087CFF] via-[#18D5FF] to-[#34D399]' },
  { id: 'violet', hex: '#8155FF', grad: 'from-[#4F46E5] via-[#8155FF] to-[#EC4899]' },
  { id: 'emerald', hex: '#10B981', grad: 'from-[#0EA5E9] via-[#10B981] to-[#FBBF24]' },
  { id: 'amber', hex: '#FBBF24', grad: 'from-[#8155FF] via-[#F472B6] to-[#FBBF24]' },
];

const MARKETING_MODES: Array<{
  id: 'seo' | 'ads' | 'ai';
  label: string;
  subtitle: string;
  route: PageRoute;
  bars: Array<{ h: number; color: string }>;
}> = [
  {
    id: 'seo',
    label: 'SEO',
    subtitle: 'Local Maps & Organic',
    route: 'seo',
    bars: [
      { h: 38, color: 'from-[#087CFF] to-[#18D5FF]' },
      { h: 52, color: 'from-[#8155FF] to-[#B44DFF]' },
      { h: 66, color: 'from-[#EC4899] to-[#F472B6]' },
      { h: 80, color: 'from-[#F97316] to-[#FBBF24]' },
      { h: 96, color: 'from-[#10B981] to-[#34D399]' },
    ],
  },
  {
    id: 'ads',
    label: 'Ads',
    subtitle: 'Google PPC & Funnels',
    route: 'google-ads',
    bars: [
      { h: 48, color: 'from-[#F97316] to-[#FBBF24]' },
      { h: 62, color: 'from-[#EC4899] to-[#F472B6]' },
      { h: 74, color: 'from-[#8155FF] to-[#C084FC]' },
      { h: 84, color: 'from-[#087CFF] to-[#18D5FF]' },
      { h: 94, color: 'from-[#06B6D4] to-[#34D399]' },
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    subtitle: 'AI Search & Leads',
    route: 'ai-search-optimisation',
    bars: [
      { h: 44, color: 'from-[#8155FF] to-[#B44DFF]' },
      { h: 58, color: 'from-[#087CFF] to-[#18D5FF]' },
      { h: 72, color: 'from-[#10B981] to-[#34D399]' },
      { h: 86, color: 'from-[#EC4899] to-[#F472B6]' },
      { h: 98, color: 'from-[#F97316] to-[#FBBF24]' },
    ],
  },
];

/**
 * Interactive 3D Developer Studio Hero Composition:
 * - True transparent background-free PNG cutout of the developer coding on a MacBook Pro (with Apple Mac logo)
 * - Curved luminous orbit of 9 clickable original-colour 3D vector technology logos
 * - Interactive Web Development IDE synced to whichever technology logo is clicked
 * - Interactive Creative Design Studio panel with live color swatch theme switching
 * - Interactive Digital Marketing & SEO Analytics panel with SEO / Ads / AI mode switching
 */
export const HeroDeveloperStudio: React.FC<HeroDeveloperStudioProps> = ({
  onNavigate,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [selectedTechId, setSelectedTechId] = useState<TechId>('laravel');
  const [activePalette, setActivePalette] = useState(DESIGN_PALETTES[0]);
  const [mktModeId, setMktModeId] = useState<'seo' | 'ads' | 'ai'>('seo');

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeTech =
    FLOATING_TECH_LOGOS.find((t) => t.id === selectedTechId) || FLOATING_TECH_LOGOS[2];
  const activeMkt =
    MARKETING_MODES.find((m) => m.id === mktModeId) || MARKETING_MODES[0];

  return (
    <div
      ref={stageRef}
      className={`relative w-full min-h-[410px] sm:min-h-[490px] lg:min-h-[560px] flex items-end justify-center pt-16 sm:pt-20 lg:pt-24 ${
        inView ? '' : 'chine-paused'
      }`}
    >
      {/* 1. Luminous Curved Orbital Arc Connecting the Floating 3D Technology Logos */}
      <svg
        viewBox="0 0 720 260"
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-[6%] inset-x-0 w-full h-auto z-10 chine-arc-glow"
      >
        <defs>
          <linearGradient id="chineOrbitStroke" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#087CFF" stopOpacity="0.18" />
            <stop offset="28%" stopColor="#18D5FF" stopOpacity="0.95" />
            <stop offset="56%" stopColor="#B44DFF" stopOpacity="0.95" />
            <stop offset="85%" stopColor="#238BFF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#8155FF" stopOpacity="0.12" />
          </linearGradient>
          <filter id="chineOrbitBlur" x="-15%" y="-30%" width="130%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M 55 210 Q 360 -20 665 185"
          fill="none"
          stroke="url(#chineOrbitStroke)"
          strokeWidth="3.2"
          filter="url(#chineOrbitBlur)"
        />
        <path
          d="M 85 228 Q 360 16 640 202"
          fill="none"
          stroke="url(#chineOrbitStroke)"
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
      </svg>

      {/* 2. Clickable Floating 3D Original-Colour Technology Logos in a Curved 3D Orbit */}
      {FLOATING_TECH_LOGOS.map((logo) => {
        const isSelected = logo.id === selectedTechId;
        return (
          <div
            key={logo.id}
            className={`absolute z-30 ${logo.positionClass} ${logo.visibilityClass}`}
          >
            <button
              type="button"
              onClick={() => setSelectedTechId(logo.id)}
              title={`Preview ${logo.name} code`}
              aria-label={`Preview ${logo.name} engineering snippet`}
              aria-pressed={isSelected}
              className={`group relative chine-float-3d ${logo.sizeClass} rounded-2xl flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18D5FF]`}
              style={{
                animationDelay: logo.floatDelay,
                background: logo.surfaceBg,
                border: isSelected
                  ? `2px solid ${logo.brandColor}`
                  : `1.5px solid ${logo.border}`,
                boxShadow: isSelected
                  ? `0 16px 32px -8px rgba(0, 0, 0, 0.9), 0 0 32px 2px ${logo.glow}, inset 0 1px 1px rgba(255, 255, 255, 0.45)`
                  : `0 14px 28px -8px rgba(0, 0, 0, 0.85), 0 0 22px -2px ${logo.glow}, inset 0 1px 1px rgba(255, 255, 255, 0.35), inset 0 -3px 6px rgba(0, 0, 0, 0.45)`,
              }}
            >
              {logo.renderSvg()}
              <span className="pointer-events-none opacity-0 hidden sm:group-hover:block transition-opacity absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#05070D]/95 border border-white/15 text-[10px] font-semibold text-white whitespace-nowrap shadow-lg">
                {logo.name}
              </span>
            </button>
          </div>
        );
      })}

      {/* 3. Left-Rear Glass Floating Panel — Interactive Creative Design Studio */}
      <div
        className="hidden sm:block text-left absolute z-10 top-[24%] left-[0%] sm:left-[2%] lg:left-[1%] w-[218px] lg:w-[258px] rounded-2xl border border-[#18D5FF]/45 bg-[#081329]/82 backdrop-blur-md overflow-hidden chine-panel-drift transition-all duration-300 hover:border-[#18D5FF]"
        style={{
          boxShadow: `0 22px 48px -18px ${activePalette.hex}55, inset 0 1px 0 rgba(255, 255, 255, 0.22)`,
          transform: 'perspective(950px) rotateY(8deg)',
        }}
      >
        <div className="px-3 py-2 border-b border-white/10 bg-[#0B1730]/92 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Palette className="w-3.5 h-3.5 shrink-0" style={{ color: activePalette.hex }} />
            <span className="text-[11px] font-semibold text-white truncate">
              Creative Design Studio
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            aria-label="Open UI/UX Design page"
            className="text-[#18D5FF] hover:text-white cursor-pointer transition-colors"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-3 grid grid-cols-12 gap-2.5">
          {/* Dynamic Editorial Artwork Mini Preview */}
          <div className="col-span-7 space-y-2">
            <div
              className={`h-16 rounded-lg overflow-hidden relative bg-gradient-to-br ${activePalette.grad} p-1.5 flex items-end transition-all duration-300`}
            >
              <svg viewBox="0 0 120 56" className="w-full h-full" aria-hidden="true">
                <circle cx="94" cy="14" r="8" fill="#FDE047" opacity="0.9" />
                <path d="M0 56 L32 22 L62 44 L86 18 L120 56 Z" fill="#1E1B4B" opacity="0.72" />
                <path d="M18 56 L52 28 L88 56 Z" fill="#18D5FF" opacity="0.55" />
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-6 rounded bg-[#0F2142] border border-white/10 p-1 flex flex-col justify-center gap-0.5">
                <span
                  className="block h-1 w-8 rounded transition-colors"
                  style={{ backgroundColor: activePalette.hex }}
                />
                <span className="block h-1 w-5 rounded bg-white/30" />
              </div>
              <div className="h-6 rounded bg-[#0F2142] border border-white/10 p-1 flex items-center justify-center">
                <span
                  className="text-[8px] font-bold tracking-wider transition-colors"
                  style={{ color: activePalette.hex }}
                >
                  Aa UI
                </span>
              </div>
            </div>
          </div>

          {/* Clickable Brand Colour Swatches */}
          <div className="col-span-5 space-y-1.5">
            <span className="block text-[9px] font-semibold text-[#AAB5C8]">Try Palette</span>
            <div className="grid grid-cols-3 gap-1">
              {DESIGN_PALETTES.map((sw) => {
                const isActive = sw.id === activePalette.id;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => setActivePalette(sw)}
                    aria-label={`Apply ${sw.id} studio palette`}
                    className={`h-4 rounded-[4px] cursor-pointer transition-transform ${
                      isActive ? 'scale-110 ring-1 ring-white' : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: sw.hex }}
                  />
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ui-ux-design')}
              className="block text-[9px] font-mono text-[#18D5FF] pt-0.5 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              UI / Branding →
            </button>
          </div>
        </div>
      </div>

      {/* 4. Right-Rear Glass Floating Panel — Live Interactive Web Development IDE Synced to Tech Logos */}
      <div
        className="hidden sm:block absolute z-10 top-[21%] right-[0%] sm:right-[1%] lg:right-[0%] w-[250px] lg:w-[300px] rounded-2xl border bg-[#071024]/88 backdrop-blur-md overflow-hidden chine-panel-drift transition-colors duration-300"
        style={{
          animationDelay: '1.2s',
          borderColor: activeTech.border,
          boxShadow: `0 24px 52px -16px ${activeTech.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.22)`,
          transform: 'perspective(950px) rotateY(-7deg)',
        }}
      >
        <div className="px-3 py-2 border-b border-white/10 bg-[#0B1730]/95 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Code2 className="w-3.5 h-3.5 shrink-0" style={{ color: activeTech.brandColor }} />
            <span className="text-[11px] font-semibold text-white truncate">
              {activeTech.name} · {activeTech.fileName}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(activeTech.route)}
            className="text-[10px] font-semibold text-[#18D5FF] hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {activeTech.ctaLabel} →
          </button>
        </div>

        <div className="p-3 font-mono text-[10px] lg:text-[11px] leading-[1.68] text-left">
          {activeTech.codeLines.map((tokens, idx) => (
            <div key={`${activeTech.id}-${idx}`} className="flex items-start gap-2.5 whitespace-pre overflow-hidden">
              <span className="text-[#64748B] select-none w-3.5 text-right tabular-nums shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="truncate">
                {tokens.map((tok, ti) => (
                  <span key={ti} style={{ color: tok.color }}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Main Human Focal Point — Background-Free Transparent Cutout Developer on MacBook Pro */}
      <div className="relative z-20 w-full max-w-[540px] lg:max-w-[610px] mx-auto">
        {/* Soft Ambient Rim Halo Behind Developer (No Box, Pure Atmospheric Light) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-12 bottom-6 rounded-full blur-[70px] opacity-40 transition-colors duration-500"
          style={{
            background: `radial-gradient(circle at 50% 55%, rgba(24, 213, 255, 0.45) 0%, ${activePalette.hex}44 48%, transparent 74%)`,
          }}
        />

        {/* Mobile & Small Screen Live IDE & Coding Atmosphere Behind Developer */}
        <div
          className="sm:hidden pointer-events-none absolute inset-x-2 top-0 bottom-6 z-0 rounded-2xl border overflow-hidden backdrop-blur-md transition-all duration-500"
          style={{
            borderColor: activeTech.border,
            background:
              'linear-gradient(180deg, rgba(7, 16, 36, 0.88) 0%, rgba(5, 11, 24, 0.94) 100%)',
            boxShadow: `0 16px 42px -10px ${activeTech.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.18)`,
          }}
        >
          {/* Top IDE Window Chrome */}
          <div className="px-3 py-1.5 border-b border-white/10 bg-[#0A1428]/95 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
              <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span className="ml-1 text-[9.5px] font-mono font-semibold text-white/90 flex items-center gap-1">
                <Code2 className="w-3 h-3 text-[#18D5FF]" />
                <span className="truncate max-w-[140px]">
                  {activeTech.name} · {activeTech.fileName}
                </span>
              </span>
            </div>
            <span
              className="text-[8.5px] font-mono px-1.5 py-0.5 rounded font-semibold tracking-wider"
              style={{
                backgroundColor: `${activeTech.brandColor}22`,
                color: activeTech.brandColor,
                border: `1px solid ${activeTech.border}`,
              }}
            >
              ● {activeTech.ctaLabel}
            </span>
          </div>

          {/* Code Body: Live Syntax Tokens + Subtle Matrix Stream */}
          <div className="relative p-2.5 font-mono text-[9.5px] leading-[1.65] text-left overflow-hidden h-[calc(100%-30px)]">
            {/* Background Ambient Upward-Scrolling Matrix Code */}
            <div className="absolute inset-0 opacity-20 overflow-hidden pointer-events-none p-2">
              <div
                className="chine-code-track flex flex-col space-y-1"
                style={{ animationDuration: '16s' }}
              >
                {[
                  { text: 'const app = express();', color: '#18D5FF' },
                  { text: 'await deployToEdge({ region: "au-east" });', color: '#34D399' },
                  { text: 'SELECT * FROM clients WHERE active = 1;', color: '#F472B6' },
                  { text: 'Shopify.checkout.initiate({ currency: "AUD" });', color: '#FBBF24' },
                  { text: 'add_action("wp_head", "chine_schema");', color: '#60A5FA' },
                  { text: 'Route::get("/gold-coast", [Seo::class]);', color: '#C084FC' },
                  { text: 'export default function DigitalCore() {}', color: '#18D5FF' },
                  { text: 'const [vitals] = useCoreWebVitals();', color: '#34D399' },
                ].map((s, si) => (
                  <div key={`m1-${si}`} className="flex items-center gap-2 whitespace-nowrap">
                    <span className="text-[#64748B] w-3 text-right tabular-nums">
                      {String(si + 1).padStart(2, '0')}
                    </span>
                    <span style={{ color: s.color }}>{s.text}</span>
                  </div>
                ))}
                {[
                  { text: 'const app = express();', color: '#18D5FF' },
                  { text: 'await deployToEdge({ region: "au-east" });', color: '#34D399' },
                  { text: 'SELECT * FROM clients WHERE active = 1;', color: '#F472B6' },
                  { text: 'Shopify.checkout.initiate({ currency: "AUD" });', color: '#FBBF24' },
                  { text: 'add_action("wp_head", "chine_schema");', color: '#60A5FA' },
                  { text: 'Route::get("/gold-coast", [Seo::class]);', color: '#C084FC' },
                  { text: 'export default function DigitalCore() {}', color: '#18D5FF' },
                  { text: 'const [vitals] = useCoreWebVitals();', color: '#34D399' },
                ].map((s, si) => (
                  <div key={`m2-${si}`} className="flex items-center gap-2 whitespace-nowrap">
                    <span className="text-[#64748B] w-3 text-right tabular-nums">
                      {String(si + 9).padStart(2, '0')}
                    </span>
                    <span style={{ color: s.color }}>{s.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Foreground Live Selected Tech Code */}
            <div className="relative z-10 space-y-0.5">
              {activeTech.codeLines.map((tokens, idx) => (
                <div
                  key={`mob-${activeTech.id}-${idx}`}
                  className="flex items-start gap-2 whitespace-pre overflow-hidden"
                >
                  <span className="text-[#64748B] select-none w-3 text-right tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">
                    {tokens.map((tok, ti) => (
                      <span key={ti} style={{ color: tok.color }}>
                        {tok.text}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>

            {/* Soft fade at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#050B18] via-[#050B18]/70 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* True Transparent WebP Cutout — Upward-Scrolling Code & Glass Panels Visible Right Behind Boy */}
        <img
          src={developerCutoutPng}
          alt="Software developer wearing glasses and headphones actively coding on a MacBook Pro with Apple logo"
          width={1000}
          height={747}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="relative z-10 w-full h-auto object-contain block select-none drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)]"
          style={{
            maskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
          }}
        />
      </div>

      {/* 6. Lower-Left Floating Glass Panel — Interactive Digital Marketing & SEO Analytics */}
      <div
        className="hidden sm:flex flex-col text-left absolute z-30 bottom-[3%] left-[0%] lg:left-[2%] w-[212px] lg:w-[238px] rounded-2xl border border-[#8155FF]/50 bg-[#081228]/88 backdrop-blur-md p-3 transition-all duration-300 hover:border-[#18D5FF]"
        style={{
          boxShadow:
            '0 20px 44px -14px rgba(0, 0, 0, 0.85), 0 0 24px -8px rgba(129, 85, 255, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        }}
      >
        <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white whitespace-nowrap">
            <BarChart3 className="w-3.5 h-3.5 text-[#18D5FF]" />
            <span>Marketing</span>
          </span>

          <div className="flex items-center gap-1">
            {MARKETING_MODES.map((m) => {
              const active = m.id === mktModeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMktModeId(m.id)}
                  className={`px-1.5 py-0.5 rounded text-[9px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#087CFF] text-white'
                      : 'text-[#94A3B8] hover:text-white bg-white/5'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-12 flex items-end justify-between gap-1.5 px-0.5">
          {activeMkt.bars.map((bar, idx) => (
            <div key={`${activeMkt.id}-${idx}`} className="flex-1 h-full flex items-end">
              <div
                className={`chine-bar-pulse w-full rounded-t bg-gradient-to-t ${bar.color} transition-all duration-300`}
                style={{
                  height: `${bar.h}%`,
                  animationDelay: `${idx * 0.3}s`,
                }}
              />
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between text-[10px] text-[#AAB5C8]">
          <span className="inline-flex items-center gap-1 truncate">
            <TrendingUp className="w-3 h-3 text-[#34D399] shrink-0" />
            <span className="truncate">{activeMkt.subtitle}</span>
          </span>
          <button
            type="button"
            onClick={() => onNavigate(activeMkt.route)}
            className="text-[#18D5FF] font-semibold hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-1"
          >
            Explore →
          </button>
        </div>
      </div>

      {/* 7. 3D Chine Digital Brand Seal (Original Black & Blue Identity) */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="About Chine Digital"
        title="Chine Digital"
        className="hidden md:flex items-center justify-center absolute z-30 bottom-[3%] right-[3%] w-10 h-10 rounded-xl border border-[#087CFF]/55 bg-[#060C1A]/90 hover:border-[#18D5FF] backdrop-blur-md cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:scale-105"
        style={{
          boxShadow:
            '0 14px 30px -10px rgba(0, 0, 0, 0.85), 0 0 22px -6px rgba(8, 124, 255, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        }}
      >
        <img
          src="/assets/aistudio/image_5ed70838.webp"
          alt="Chine Digital brand emblem"
          width={24}
          height={24}
          className="w-6 h-6 object-contain rounded-full"
          loading="lazy"
          decoding="async"
        />
      </button>
    </div>
  );
};
