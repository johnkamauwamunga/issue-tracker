'use client'
import Link from "next/link";
import React from "react";
import { IoBugSharp } from "react-icons/io5";
import {usePathname} from "next/navigation";
import classnames from 'classnames'

const NavBar = () => {

    const currentPath = usePathname();

    console.log("currentPath", currentPath);
    const links =[
        {label:"Home", href:"/"},
        {label:"Issue", href:"/issues"},
    ]
  return (
    <nav className="flex space-x-6 h-8 items-center bg-amber-100 text-black">
      <Link href="/">
        <IoBugSharp className="text-2xl" />
      </Link>
      <ul className="flex gap-x-6">
        {/* <Link href="/">Home</Link>
        <Link href="/issues">Issue</Link> */}
        {links.map((link)=><li key={link.href}><Link className={`${link.href === currentPath ? 'text-zinc-900': 'text-zinc-400 hover:text-zinc-700 transition-colors'}`} href={link.href}>{link.label}</Link></li>)}
      </ul>
    </nav>
  );
};

export default NavBar;
