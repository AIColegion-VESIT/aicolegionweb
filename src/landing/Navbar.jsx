// src/landing/Navbar.jsx
// Single persistent site navigation — rendered once in App.jsx, never inside pages.
// Uses position:fixed + left:50% + translateX(-50%) so it is completely decoupled
// from page layout, scrolling, and route transition animations.

import { useLocation, useNavigate } from 'react-router-dom';
import BottomNavBar from '@/components/ui/bottom-nav-bar';
import { Home, Sparkles, Calendar, Users, MessageCircle } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home',    path: '/',        icon: Home          },
  { label: 'About',   path: '/about',   icon: Sparkles      },
  { label: 'Events',  path: '/events',  icon: Calendar      },
  { label: 'Council', path: '/council', icon: Users         },
  { label: 'Contact', path: '/contact', icon: MessageCircle },
];

const getActiveIndex = (pathname) => {
  if (pathname === '/')                                    return 0;
  if (pathname === '/about')                               return 1;
  if (pathname.startsWith('/events'))                      return 2;
  if (pathname === '/council' || pathname === '/team')     return 3;
  if (pathname === '/contact')                             return 4;
  return 0;
};

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const items = NAV_LINKS.map((link) => ({
    label: link.label,
    icon:  link.icon,
    onClick: () => {
      if (location.pathname !== link.path) navigate(link.path);
    },
  }));

  return (
    /*
      Fixed wrapper — CSS handles position, NOT framer-motion.
      This div never participates in any layout flow, so page height / padding
      changes cannot move it. translateX(-50%) centres it horizontally.
    */
    <div
      style={{
        position:  'fixed',
        top:       '20px',
        left:      '50%',
        transform: 'translateX(-50%)',
        zIndex:    1000,
        width:     'max-content',
        pointerEvents: 'auto',
        marginRight: 0,
      }}
      aria-label="Site Navigation"
    >
      <BottomNavBar
        items={items}
        activeIndex={getActiveIndex(location.pathname)}
      />
    </div>
  );
};

export default Navbar;
