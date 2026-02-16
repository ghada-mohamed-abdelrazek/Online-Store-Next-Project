import Image from "next/image";
import Link from "next/link";
import React from 'react'

export default function HeroSection() {
    return (
        <div className="flex h-200 items-center justify-center">
            <div className=" mt-24 ">
                <Image
                    src="/ecommerce.jpg"
                    alt="ecommerce"
                    fill
                    priority
                    className="object-fill  -z-10"
                />
                <div className="relative z-10 text-center">
                    <h1 className="text-7xl   mb-20 font-bold ">
                        Welcome To Online Store
                    </h1>
                </div>
                <div className="flex flex-row gap-3 justify-center ">
                    <Link
                        href='/product'
                        className="bg-[#d00000]  px-8 py-6 text-primary-800 text-lg text-white font-semibold hover:bg-red-900 transition-all rounded-full"
                    >
                        Get All Product
                    </Link>
                    <Link
                        href='/category'
                        className=" border border-[#d00000] text-[#d00000] font-semibold hover:bg-gray-100   px-8 py-6 text-primary-800 text-lg transition-all rounded-full"
                    >
                        Cateogries
                    </Link>
                </div>
            </div>
        </div>
    )
}

