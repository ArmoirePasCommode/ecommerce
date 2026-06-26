"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

type PrefetchLinkProps = ComponentProps<typeof Link>;

export default function PrefetchLink({ href, children, ...props }: PrefetchLinkProps) {
  const router = useRouter();

  return (
    <Link
      href={href}
      prefetch={false}
      onMouseEnter={() => router.prefetch(href.toString())}
      {...props}
    >
      {children}
    </Link>
  );
}
