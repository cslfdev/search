import { APP_NAME } from "@/lib/site";

const SIZES = {
  large: "text-[clamp(3.5rem,15vw,6.5rem)]",
  small: "text-2xl",
};

export function Wordmark({ size }: { size: keyof typeof SIZES }) {
  return <span className={`wordmark ${SIZES[size]}`}>{APP_NAME}</span>;
}
