import Image from "next/image";
import { useState } from "react";

import { pictureFit } from "@/features/document/pictureFit";

export function ResultPicture({ url }: { url: string }) {
  const [hasFailed, setHasFailed] = useState(false);
  const [fit, setFit] = useState<ReturnType<typeof pictureFit>>("fill");
  if (hasFailed) return null;

  return (
    <Image
      src={url}
      alt=""
      width={1200}
      height={630}
      unoptimized
      referrerPolicy="no-referrer"
      className="result-picture"
      data-fit={fit}
      onLoad={(event) => setFit(pictureFit(event.currentTarget))}
      onError={() => setHasFailed(true)}
    />
  );
}
