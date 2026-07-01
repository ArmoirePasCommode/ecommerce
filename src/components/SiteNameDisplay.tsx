"use client";

export default function SiteNameDisplay() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "My Supa Store";

  return (
    <span className="text-xs text-gray-400" title="NEXT_PUBLIC_* is exposed to the browser">
      {siteName}
    </span>
  );
}
