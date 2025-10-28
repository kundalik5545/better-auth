"use server";

export async function EmailTemplate({ magicLinkUrl }) {
  return (
    <div>
      <h1>Your Magic Link</h1>
      <p>Click the link below to sign in:</p>
      <a href={magicLinkUrl}>Click here</a>
      <p>If you did not request this link, please ignore this email.</p>
    </div>
  );
}
