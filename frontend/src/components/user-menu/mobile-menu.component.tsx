'use client';

import { useUserStore } from '@services/user-service/user-service';
import { Icon, PopupMenu } from '@sk-web-gui/react';
import { capitalize } from 'lodash';
import { Menu } from 'lucide-react';
import NextLink from 'next/link';
import { useTranslation } from 'react-i18next';

import { headerMenuButtonClasses } from './header-menu-button';

export default function MobileMenu() {
  const userName = useUserStore((state) => state.user.name).trim();
  const { t } = useTranslation();

  if (!userName) return null;

  return (
    <div className="relative">
      <PopupMenu align="end">
        <PopupMenu.Button
          className={headerMenuButtonClasses}
          iconButton
          variant="tertiary"
          showBackground={false}
          aria-label={t('layout:header.menu')}
        >
          <Icon icon={<Menu />} />
        </PopupMenu.Button>
        <PopupMenu.Panel>
          <PopupMenu.Group>
            <label>{userName}</label>
          </PopupMenu.Group>
          <PopupMenu.Items>
            <PopupMenu.Item>
              <NextLink href="/">{t('layout:nav.my_work')}</NextLink>
            </PopupMenu.Item>
            <PopupMenu.Item>
              <NextLink href="/logout">{capitalize(t('common:logout'))}</NextLink>
            </PopupMenu.Item>
          </PopupMenu.Items>
        </PopupMenu.Panel>
      </PopupMenu>
    </div>
  );
}
