import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignOutButton,
  SignUp,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import React from "react";

function Navigation() {
  return (
    <nav className="border-b bg-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-lg font-semibold">Next.js</h1>
          </div>
          <div className="flex items-center gap-2">
            <SignedOut>
              <SignInButton>
                <button className="border rounded px-4 py-2 bg-blue-500 text-white">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="border rounded px-4 py-2">Sign up</button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href={"/user-profile"}>Profile</Link>
              {/* <UserButton /> */}
              <SignOutButton />
            </SignedIn>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
