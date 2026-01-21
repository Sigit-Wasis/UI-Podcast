"use client";

import { useState } from "react";

export default function Navbar() {

    const [scrolled, setScrolled] = useState(false);

    return (
        <>
            {/* Navbar */}
            <div className={`px-[8%] lg:px-[16%] fixed top-0 left-0 w-full z-50 navbar transation-all 
                duration-300 ${scrolled ? "bg-black/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
                <div className="flex justify-between items-center gap-5 py-3">
                    {/* Logo */}
                    <div className="flex">
                        Logo
                    </div>
                </div>
            </div>
        </>
    );
}   