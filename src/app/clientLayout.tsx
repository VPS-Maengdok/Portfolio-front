'use client';

import Body from '@/component/layout/body';
import SidePanel, { SocialLinks } from '@/component/layout/sidePanel';
import { createContext, ReactNode, useContext, useState } from 'react';
import { useIsMobileScreen } from './hooks/useIsMobileScreen';

type MenuControlContextType = (value: boolean) => void;
const MenuControlContext = createContext<MenuControlContextType>(() => {
  // noop placeholder so hook consumers never throw
});

const MenuVisibilityContext = createContext<boolean>(false);

export function useMenuControl() {
  return useContext(MenuControlContext);
}

export function useMenuVisibility() {
  return useContext(MenuVisibilityContext);
}

type ClientLayoutProps = {
  children: ReactNode;
  links: SocialLinks;
};

export default function ClientLayout({ children, links }: ClientLayoutProps) {
  // Only the mobile drawer is local UI state: the current page comes from the URL.
  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const isMobileScreen = useIsMobileScreen();

  return (
    <MenuControlContext.Provider value={setOpenMenu}>
      <MenuVisibilityContext.Provider value={openMenu}>
        <div
          className="home"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobileScreen ? '1fr' : '1fr 3fr',
            gridTemplateRows: 'auto',
            gridTemplateAreas: isMobileScreen
              ? '"body"'
              : '"sidePanel body"',
            height: '100vh',
          }}
        >
          <SidePanel links={links} openMenu={isMobileScreen && openMenu} />
          <Body>{children}</Body>
        </div>
      </MenuVisibilityContext.Provider>
    </MenuControlContext.Provider>
  );
}
