'use client';

import { Logo } from '@sk-web-gui/react';
import NextLink from 'next/link';
import { useTranslation } from 'react-i18next';

interface HeaderLogoProps {
  title: string;
  subtitle?: string;
  href?: string;
}

/** The logo for the dark header: the symbol and texts are always light, in both light and dark mode. */
export default function HeaderLogo({ title, subtitle = '', href = '/' }: Readonly<HeaderLogoProps>) {
  const { t } = useTranslation();
  const name = subtitle ? `${title} ${subtitle}` : title;

  return (
    <NextLink
      href={href}
      className="flex items-center gap-12 no-underline text-primitives-gray-lightest"
      aria-label={`${name}. ${t('layout:header.goto_start')}`}
    >
      <Logo variant="symbol" className="h-40 text-primitives-gray-lightest" />
      <span className="flex flex-col leading-tight">
        <span className="font-header font-bold text-large">{title}</span>
        {subtitle && <span className="text-small">{subtitle}</span>}
      </span>
    </NextLink>
  );
}
