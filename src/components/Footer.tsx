import Image from "next/image";
import Link from "next/link";
const Footer = () => {
    return (
    <footer className="bg-neutral-primary-soft rounded-base shadow-xs  m-4">
        <div className="w-full  mx-auto p-4 md:py-8">
            <div className="sm:flex sm:items-center sm:justify-between">
                <Link href="/" >
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        width={110}
                        height={40}
                        className="rounded"
                    />
                </Link>
                <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0">
                    <li>
                        <Link
                            href="/"
                            className = "hover:underline hover:text-[#d00000] me-4 md:me-6"
                            > Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/product"
                            className = "hover:underline hover:text-[#d00000] me-4 md:me-6"
                        > Product
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/category"
                            className = "hover:underline hover:text-[#d00000] me-4 md:me-6"
                            > Cateogry
                        </Link>
                    </li>
                </ul>
            </div>
            <hr className="my-6 border-gray-100 sm:mx-auto lg:my-8" />
            <span className="block text-sm text-body sm:text-center">© 2026 Online Store. All Rights Reserved.</span>
        </div>
    </footer>
    );
};

export default Footer;
