"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";

const SignInPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { data: session, isPending, error, refetch } = authClient.useSession();

  useEffect(() => {
    if (session?.user) {
      console.log("User is logged in, redirecting to dashboard");
      redirect("/dashboard");
    }
  }, [session?.user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // handle signup logic here

    const { data, error } = await authClient.signIn.email(
      {
        email: email,
        password: password,
        rememberMe: true,
        callbackURL: "http://localhost:3000/dashboard",
      },
      {
        onRequest: (ctx) => {
          //show loading
          console.log("Signing in...");
        },
        onSuccess: (ctx) => {
          //redirect to the dashboard or sign in page
          redirect("/dashboard");
        },
        onError: (ctx) => {
          console.log("Error signing in:", ctx.error.message);
        },
      }
    );

    console.log("data", data);
    console.log("error", error);
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col space-y-4 border p-6 rounded w-80"
      >
        <h1 className="text-2xl font-bold mb-4">Sign In</h1>
        <Label className="flex items-center justify-between space-y-2">
          <span>Email</span>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-40"
          />
        </Label>
        <Label className="flex items-center justify-between space-y-2 ">
          <span>Password</span>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-40"
          />
        </Label>
        <Button type="submit">Sign In</Button>
      </form>
    </div>
  );
};

export default SignInPage;
