"use client";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import React from "react";
import { Button } from "../ui/button";

const MainNav = () => {
  const mainNavLinks = [
    { href: "/", title: "Home" },
    { href: "/dashboard", title: "Dashboard" },
    { href: "/signin", title: "Sign In" },
    { href: "/signup", title: "Sign Up" },
  ];

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          console.log("Logged out successfully!");
          redirect("/signin"); // redirect to login page
        },
      },
    });
  };
  return (
    <div className="p-4 border-b flex justify-between items-center">
      <ul className="flex space-x-4">
        {mainNavLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="underline hover:text-blue-500">
              {link.title}
            </a>
          </li>
        ))}
      </ul>

      <Button onClick={handleLogout} variant="outline">
        Logout
      </Button>
    </div>
  );
};

export default MainNav;
