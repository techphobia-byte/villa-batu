if (process.env.NETLIFY === "true") {
  const required = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  ];
  const missing = required.filter((name) => !process.env[name]?.trim());

  if (missing.length > 0) {
    console.error(`Missing required Netlify build environment variables: ${missing.join(", ")}. Set them with Builds scope for this deploy context.`);
    process.exitCode = 1;
  }
}
