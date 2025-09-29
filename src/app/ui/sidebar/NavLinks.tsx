"use client"

import {useContext} from 'react';
import { StoreContext } from '@/app/context';

import { 
  HomeIcon, 
  UserGroupIcon, 
  BookOpenIcon, 
  CubeTransparentIcon, RectangleStackIcon, CogIcon, TruckIcon,Squares2X2Icon, ShoppingCartIcon } from "@heroicons/react/24/solid";

import Link from "next/link";

const links = [
  {name: 'Home', href: '/', icon: HomeIcon},
  {name: 'Books', href: '/store', icon: BookOpenIcon},
  {name: 'Sell or Lend', href: '/store/sell-lend', icon: RectangleStackIcon},
  {name: 'Cart', href: '/store/cart', icon: ShoppingCartIcon},
  {name: 'Track Order', href: '/store/track-order', icon: TruckIcon},
  {name: 'Community', href: '/store/communities', icon: UserGroupIcon},
  {name: 'Settings', href: '/store/settings', icon: CogIcon},
  {name: 'About', href: '/store/about', icon: Squares2X2Icon},
  {name: 'Admin', href: '/store/admin', icon: CubeTransparentIcon},
]




const NavLinks = () => {
    const { cartData } = useContext(StoreContext);

    return (
        <div>
            {
                links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="flex h-[48px] grow items-center justify-center gap-2 rounded-md p-3 text-sm font-medium hover:bg-sky-100 hover:text-purple-600 md:flex-none md:justify-start md:px-3"
                    >
                        <link.icon className="w-6" />
                      {cartData.length > 0 && link.name === 'Cart' && (
                        <span className="ml-1 inline-flex items-center justify-center rounded-full bg-red-600 px-2 py-1 text-xs font-bold text-white">{cartData.length}</span>
                        
                      )}
                      <div className="hidden md:block">{link.name}</div>
                    </Link>
                ))
            }
        </div>

    );
}

export default NavLinks;