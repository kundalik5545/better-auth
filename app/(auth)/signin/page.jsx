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
  const [magicLinkEmail, setMagicLinkEmail] = useState("");

  const handleMagicLinkSubmit = async (e) => {
    e.preventDefault();

    const { data, error } = await authClient.signIn.magicLink({
      email: magicLinkEmail,
      callbackURL: "/dashboard",
      newUserCallbackURL: "/welcome",
      errorCallbackURL: "/error",
    });
    console.log("data is", data);
    console.log("error is", error);
  };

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
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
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

      <div className="magic-link border p-6 rounded w-80">
        <h2 className="text-xl font-bold mb-4">Magic Link Sign In</h2>
        <p className="text-sm text-muted-foreground">
          Enter your email address and we'll send you a magic link to sign in.
        </p>
        <form
          onSubmit={handleMagicLinkSubmit}
          className="flex flex-col space-y-4"
        >
          <Label className="flex items-center justify-between space-y-2">
            <span>Email</span>
            <Input
              type="email"
              value={magicLinkEmail}
              onChange={(e) => setMagicLinkEmail(e.target.value)}
              required
              className="w-40"
            />
          </Label>
          <Button type="submit">Send Magic Link</Button>
        </form>
      </div>
    </div>
  );
};

export default SignInPage;
