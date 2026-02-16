"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function SignUpPage() {
    const [form, setForm] = useState({
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        console.log("Register Data:", form);
    };

    return (
        <div className="flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-lg w-[420px] p-10 rounded-2xl shadow-2xl">

                <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">
                    Sign Up
                </h1>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D00000]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Username
                        </label>
                        <input
                            type="text"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D00000]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D00000]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D00000]"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#D00000] hover:bg-red-900 text-white py-3 rounded-lg font-medium transition"
                    >
                        Create Account
                    </button>
                    <div className="text-center text-gray-500 mb-4">or</div>
                    <div className="flex justify-center gap-4 mb-6">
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
                    Already have an account?{" "}
                    <Link
                        href="/signin"
                        className="hover:underline text-[#D00000] font-medium"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
