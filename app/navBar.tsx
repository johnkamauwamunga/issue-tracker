import Link from "next/link";
import React from "react";

const NavBar = () => {
  return (
    <nav className="flex">
      <Link href="/">Home</Link>
      <ul className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/issues">Issue</Link>
      </ul>
    </nav>
  );
};

export default NavBar;
