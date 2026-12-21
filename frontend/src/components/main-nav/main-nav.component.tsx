'use client';

import { headerNavItemClasses } from '@components/user-menu/header-menu-button';
import { useHandlerGroupStore } from '@services/handler-group-service/handler-group-service';
import { Checkbox, NavigationBar, PopupMenu } from '@sk-web-gui/react';
import { ChevronDown } from 'lucide-react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';

const START_PATH = '/';

export default function MainNav() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const { groups, selectedGroupIds, toggleGroup } = useHandlerGroupStore(
    useShallow((state) => ({
      groups: state.groups,
      selectedGroupIds: state.selectedGroupIds,
      toggleGroup: state.toggleGroup,
    }))
  );

  return (
    <NavigationBar
      current={pathname === START_PATH ? 0 : undefined}
      size="md"
      showBackground={false}
      aria-label={t('layout:nav.label')}
    >
      <NavigationBar.Item>
        <NextLink href={START_PATH} className={headerNavItemClasses}>
          {t('layout:nav.my_work')}
        </NextLink>
      </NavigationBar.Item>
      <NavigationBar.Item>
        <PopupMenu align="end">
          <PopupMenu.Button
            className={headerNavItemClasses}
            variant="tertiary"
            showBackground={false}
            rightIcon={<ChevronDown />}
          >
            {t('layout:nav.handler_groups')}
          </PopupMenu.Button>
          <PopupMenu.Panel>
            {groups.length === 0 ?
              <p className="px-12 py-8 text-small">{t('layout:nav.no_handler_groups')}</p>
            : <PopupMenu.Items autoFocus={false}>
                {groups.map((group) => (
                  <PopupMenu.Item key={group.id} closeOnClick={false}>
                    <Checkbox
                      labelPosition="left"
                      value={group.id}
                      checked={selectedGroupIds.includes(group.id)}
                      onChange={() => {
                        toggleGroup(group.id);
                      }}
                    >
                      {group.name}
                    </Checkbox>
                  </PopupMenu.Item>
                ))}
              </PopupMenu.Items>
            }
          </PopupMenu.Panel>
        </PopupMenu>
      </NavigationBar.Item>
    </NavigationBar>
  );
}
