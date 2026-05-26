"use client";

import React, { useContext, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeContext } from '../theme-provider';

import { FaHome, FaInfoCircle, FaServicestack, FaPhone, FaSignOutAlt, FaChevronLeft, FaChevronRight, FaBox, FaMoon, FaSun } from 'react-icons/fa';

const Sidebar = () => {
    const pathname = usePathname();
    const [open, setOpen] = useState(true);

    const menus = [{ name: "Home", icon: <FaHome />, href: "/" },
    { name: "About", icon: <FaInfoCircle />, href: "/about" },
    { name: "Services", icon: <FaServicestack />, href: "/services" },
    { name: "Contact", icon: <FaPhone />, href: "/contact" },
    { name: "ProductsPage", icon: <FaBox />, href: "/products" }];

    const handleLogout = () => {    
        const confirmed = window.confirm('Warning: You are about to logout. Do you want to continue?');

        if (confirmed) {
            window.alert("Logged out successfully.")
        }
    };

    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <nav className={`h-screen bg-[var(--surface)] text-[var(--foreground)] p-4
    
            flex flex-col justify-between 
            overflow-hidden transition-[width] duration-300
            ease-in-out ${open ? 'w-64' : 'w-20'}`}>

            <div>
                <div className='flex items-center justify-between mb-6'>
                    <h2 className={`text-2xl font-bold whitespace-nowrap overflow-hidden 
                        transition-all duration-300 ese-in-out ${open ? 'max-w-full opacity-100' : 'max-w-0 opacity-0'}`}>
                        Sidebar
                    </h2>
                    <button
                        onClick={() => setOpen((prev) => !prev)}
                        className='p-2 rounded-full bg-[var(--surface-strong)] hover:bg-[var(--surface)] transition-colors duration-300'
                        aria-label={open ? 'Close sidebar' : 'Open sidebar'}
                    >
                        {open ? <FaChevronLeft /> : <FaChevronRight />}
                    </button>
                </div>
                <ul className='space-y-3'>
                    {menus.map((menu) => {
                        const active = pathname === menu.href;
                        return (<li key={menu.name}>
                            <Link href={menu.href}
                                className={`flex items-center gap-4 p-3
                             rounded-xl transition-all duration-300
                              ${active ? "bg-blue-500 shadow-lg" : "hover:bg-[var(--surface-strong)] "} `}>
                                <span className=' text-xl '>{menu.icon}</span>
                                <span className={`whitespace-nowrap transition-all duration-300 
                                    ${open ? 'opacity-100' : 'opacity-0 hidden'}`}>{menu.name}</span>
                            </Link>
                        </li>);
                    })}
                </ul>
            </div>
            <div className="space-y-3">
                <button
                    onClick={toggleTheme}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-[var(--surface-strong)] px-3 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[var(--surface)]"
                >
                    {theme === 'dark' ? <FaSun /> : <FaMoon />}
                    {open && (theme === 'dark' ? 'Light Mode' : 'Dark Mode')}
                </button>
                <button onClick={handleLogout}
                    className='flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 px-3 py-3 text-sm font-semibold text-white transition hover:bg-red-500'>
                    <FaSignOutAlt />
                    {open && "Logout"}
                </button>
            </div>
        </nav >
    );
}

export default Sidebar;
