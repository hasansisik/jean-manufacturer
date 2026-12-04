import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Single source of horizontal page padding and max width. */
export default function Container({ children, className = "" }: Props) {
  return <div className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`}>{children}</div>;
}
