'use client';

import { useUserStore } from '@services/user-service/user-service';
import { Icon, UserMenu as SkUserMenu } from '@sk-web-gui/react';
import { capitalize } from 'lodash';
import { LogOut } from 'lucide-react';
import NextLink from 'next/link';
import { useTranslation } from 'react-i18next';

import { getUserInitials } from './user-initials';

export default function UserMenu() {
  const userName = useUserStore((state) => state.user.name).trim();
  const { t } = useTranslation();

  if (!userName) return null;

  const logoutLabel = capitalize(t('common:logout'));

  // The work title and group go in `menuSubTitle` once the backend provides them.
  return (
    <SkUserMenu
      initials={getUserInitials(userName)}
      buttonSize="sm"
      menuTitle={userName}
      aria-label={t('layout:header.user_menu')}
      menuGroups={[
        {
          label: logoutLabel,
          elements: [
            {
              label: logoutLabel,
              element: () => (
                <NextLink key="logout" href="/logout">
                  <Icon icon={<LogOut />} /> {logoutLabel}
                </NextLink>
              ),
            },
          ],
        },
      ]}
    />
  );
}
