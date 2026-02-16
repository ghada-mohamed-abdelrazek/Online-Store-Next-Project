"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function SignInPage() {
    return (
        <div className="min-h-100 flex items-center justify-center ">
            <div className="bg-white/90 backdrop-blur-lg w-[420px] p-10 rounded-2xl shadow-2xl">

                <h1 className="text-3xl font-semibold text-center text-gray-700 mb-8">
                    Sign In
                </h1>
                <form className="space-y-5">
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Username
                        </label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <label>Password</label>
                            <span className="cursor-pointer hover:underline">
                                Forgot?
                            </span>
                        </div>

                        <input
                            type="password"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#D00000] hover:bg-red-900 text-white py-3 rounded-lg font-medium transition"
                    >
                        Sign In
                    </button>
                    <div className="text-center text-gray-500 mb-6">or</div>

                    <div className="flex justify-center gap-4 mb-8">
                    <button
                        type="button"
                        onClick={() => signIn("facebook", { redirectTo: "/" })}
                        className="flex items-center gap-3 bg-blue-600 hover:bg-blue-800 text-white px-6 py-3 rounded-lg shadow-md transition"
                    >
                        <FaFacebookF />
                        Facebook
                    </button>

                    <button
                        type="button"
                        onClick={() => signIn("google", { redirectTo: "/" })}
                        className="flex items-center gap-3 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg shadow-md transition"
                    >
                        <FcGoogle size={20} />
                        Google
                    </button>
                    </div>
                </form>
                <p className="text-center text-sm text-gray-500 mt-6">
                Not a member?{" "}
                <Link
                    href="/signup"
                    className="hover:underline text-[#D00000] font-medium"
                >
                    Sign up now
                </Link>
                </p>
            </div>
        </div>
    );
}
