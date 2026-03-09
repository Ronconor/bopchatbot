"use client";

import { useActionState } from "react";
import { login, signup, type FormState } from "../actions";
import Link from "next/link";

const initialState: FormState = {
    error: null,
    message: null,
    success: false,
};

export default function LoginPage() {
    const [loginState, loginAction, isLoginPending] = useActionState(login, initialState);
    const [signupState, signupAction, isSignupPending] = useActionState(signup, initialState);

    // We toggle between login and signup form mode
    // For simplicity here, we assume default is login, 
    // but you can implement state toggle if needed. 
    // For demonstration, we use two separate forms if needed, but we'll stick to a mixed approach.

    return (
        <div className="flex min-h-svh items-center justify-center bg-zinc-50 p-6 md:p-10 dark:bg-zinc-900">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2 text-center">
                        <h1 className="text-2xl font-bold">Welcome back</h1>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Enter your email below to login to your account
                        </p>
                    </div>

                    <form action={loginAction} className="flex flex-col gap-4">

                        {(loginState.error || signupState.error) && (
                            <div className="rounded-md bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-900">
                                {loginState.error || signupState.error}
                            </div>
                        )}

                        {(signupState.message) && (
                            <div className="rounded-md bg-green-50 p-3 text-sm text-green-600 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-900">
                                {signupState.message}
                            </div>
                        )}

                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-sm font-medium">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="m@example.com"
                                required
                                className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="text-sm font-medium">
                                    Password
                                </label>
                                <Link
                                    href="#"
                                    className="text-sm font-medium underline underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-50"
                                >
                                    Forgot your password?
                                </Link>
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isLoginPending}
                            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 bg-zinc-900 text-zinc-50 shadow hover:bg-zinc-900/90 h-9 px-4 py-2 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90"
                        >
                            {isLoginPending ? "Logging in..." : "Login"}
                        </button>
                        <button
                            formAction={signupAction}
                            disabled={isSignupPending}
                            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 border border-zinc-200 bg-white shadow-sm hover:bg-zinc-100 hover:text-zinc-900 h-9 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                        >
                            {isSignupPending ? "Signing up..." : "Sign Up"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
