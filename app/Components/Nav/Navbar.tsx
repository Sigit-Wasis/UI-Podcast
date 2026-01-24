"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/images/Logo-icon.png";
import menuDot from "@/public/images/Menu-dot.svg";

export default function Navbar() {

    const [scrolled, setScrolled] = useState(false);

    return (
        <>
            {/* Navbar */}
            <div className={`px-[8%] lg:px-[16%] fixed top-0 left-0 w-full z-50 navbar transation-all 
                duration-300 ${scrolled ? "bg-black/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
                <div className="flex justify-between items-center gap-5 py-3">
                    <div className="flex items-center gap-8">
                        <Link href="/">
                            <div className="flex items-center gap-2 overflow-hidden">
                                <Image src={Logo} alt="Logo" className="object-cover w-8 h-8" />
                                <h1 className="MetalMania text-4x1 tracking-wider">
                                    Wave <span className="text-(--prim)">Cast</span>
                                </h1>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}   