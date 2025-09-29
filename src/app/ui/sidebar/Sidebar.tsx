"use client";

import Link from 'next/link';


import Logo from './Logo';
import NavLinks from './NavLinks';
import { ArrowLeftEndOnRectangleIcon } from '@heroicons/react/16/solid';
import { useState } from 'react';



const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger button for small screens */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-purple-600 text-white rounded p-2 shadow"
        onClick={() => setOpen(true)}
        aria-label="Open sidebar"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-menu"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
      </button>

      {/* Sidebar overlay for small screens */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-40" onClick={() => setOpen(false)} />
      )}

      {/* Sidebar drawer for small screens */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-50 z-50 transition-transform duration-300 md:static md:block md:h-full md:w-64 md:bg-gray-50 ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        style={{ boxShadow: open ? "2px 0 8px rgba(0,0,0,0.1)" : "none" }}
      >
        <div className="flex h-full flex-col px-3 py-4 md:px-2">
          <Link
            className="mb-4 flex items-center justify-center bg-purple-600 rounded-xl p-3 shadow-md w-full"
            href="/store"
          >
            <div className="w-24 h-16 flex items-center justify-center text-white">
              <Logo />
            </div>
          </Link>
          <div className="flex flex-wrap gap-2 justify-center md:grow flex-row md:justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2 text-black">
            <NavLinks />
            <form>
              <button className="flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium text-black hover:bg-sky-100 hover:text-purple-600 md:flex-none md:justify-start md:px-3">
                <ArrowLeftEndOnRectangleIcon className="w-6 text-black" />
                <div className="hidden md:block">Sign Out</div>
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;