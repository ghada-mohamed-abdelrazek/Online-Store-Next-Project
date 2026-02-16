import Image from 'next/image'
import Link from 'next/link'
import LinkPath from './LinkPath'
import SearchInput from './SearchInput'
import { FaOpencart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { auth } from '@/services/auth';
import UserMenu from "./UserMenu";

const links = [
    { name: "Home", path: "/" },
    { name: "Product", path: "/product" },
    { name: "Category", path: "/category" },
    { name: <FaOpencart size={20} />, path: "/cart" },
];

export default async function Navigation() {
    const session = await auth();
    console.log(session)
    const nav = [...links];
    if (!session) {
    nav.push({ name: <CgProfile size={20} />, path: "/signin" });
  }
    return (
        <nav className="w-full border-b border-gray-300 bg-[#EEEBEE]">
            <div className="mx-auto flex items-center justify-between max-w-[92%] px-4 py-2">

                <Link href="/">
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        width={110}
                        height={40}
                        className="rounded"
                    />
                </Link>

                <SearchInput />

                <ul className="flex gap-4 items-center">
                    {nav.map(({ name, path }) => (
                        <li key={path}>
                            <LinkPath name={name} path={path} />
                        </li>
                    ))}
                    {session?.user && (
                        <UserMenu image={session.user.image} />
                    )}
                </ul>
            </div>
        </nav>
    );
}
