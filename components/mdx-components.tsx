import type { ComponentPropsWithoutRef, ReactNode } from "react";

export function Tip({ children }: { children: ReactNode }) {
  return <aside className="my-7 rounded-r-lg border-l-4 border-amber bg-amber/10 px-5 py-4"><strong>Worth knowing</strong><div className="mt-1">{children}</div></aside>;
}

export const mdxComponents = {
  Tip,
  a: (props: ComponentPropsWithoutRef<"a">) => <a {...props} rel="noreferrer" />,
};
