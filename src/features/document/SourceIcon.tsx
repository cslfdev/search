import Image from "next/image";

import { faviconPath } from "@/lib/source";

export function SourceIcon({ url }: { url: string }) {
  return (
    <Image
      src={faviconPath(url)}
      alt=""
      width={24}
      height={24}
      unoptimized
      className="size-6 shrink-0 rounded-md object-contain"
    />
  );
}
