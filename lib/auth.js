// app/api/auth/[...betterAuth]/route.ts
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@/lib/generated/prisma/client";
import { magicLink } from "better-auth/plugins";
import { Resend } from "resend";
import { EmailTemplate } from "@/components/EmailTemplate";

const prisma = new PrismaClient();
const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
  // ✅ Prisma adapter setup
  database: prismaAdapter(prisma, {
    provider: "postgresql", // change to your DB type (sqlite, mysql, etc.)
  }),

  // ✅ enable passwordless magic link
  emailAndPassword: {
    enabled: true,
  },

  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        try {
          const emailHtml = `
            <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #4F46E5;">Welcome to Better Auth</h2>
              <p style="color: #374151; font-size: 16px; line-height: 24px;">
                Click the button below to sign in to your account. This link will expire in 24 hours.
              </p>
              <div style="margin: 30px 0;">
                <a href="${url}"
                   style="background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                  Sign in to Better Auth
                </a>
              </div>
              <p style="color: #6B7280; font-size: 14px;">
                If you didn't request this email, you can safely ignore it.
              </p>
              <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 20px 0;" />
              <p style="color: #6B7280; font-size: 12px;">
                If the button doesn't work, copy and paste this link into your browser:<br/>
                ${url}
              </p>
            </div>
          `;

          const { error } = await resend.emails.send({
            from: "BetterAuth <onboarding@resend.dev>",
            to: email,
            subject: "Your magic login link",
            html: emailHtml,
            // react: EmailTemplate({ magicLinkUrl: url }),
            tags: [{ name: "category", value: "auth" }],
            headers: {
              "X-Entity-Ref-ID": new Date().getTime().toString(),
            },
          });

          if (error) {
            console.error("❌ Error sending email:", error);
            throw new Error(String(error));
          }

          console.log("✅ Magic link email sent to", email);
        } catch (err) {
          console.error("🔥 Failed to send magic link:", err.message);
        }
      },
    }),
  ],
});
