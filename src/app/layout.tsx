import type { Metadata } from "next";
import type { ReactNode } from "react";

import { APP_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: APP_NAME, template: `%s - ${APP_NAME}` },
  description: "Search the web and read the answers right here.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
