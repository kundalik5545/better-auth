import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";

const DashboardPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signin");
  }

  return (
    <div>
      <h1>Dashboard Page</h1>
      <p>Welcome, {session.user?.name}</p>
      <p>Email: {session.user?.email}</p>
      <p>ID: {session.user?.id}</p>
      <p>Email Verified: {session.user?.emailVerified ? "Yes" : "No"}</p>
    </div>
  );
};

export default DashboardPage;
