import type { ReactNode } from "react";

type NoticeProps = { title: string; children?: ReactNode; isError?: boolean };

export function Notice({ title, children, isError }: NoticeProps) {
  return (
    <div
      role={isError ? "alert" : undefined}
      className="py-16 lg:grid lg:grid-cols-(--page-columns)"
    >
      <div className="page-column lg:col-start-2">
        <p className="text-2xl leading-snug font-semibold text-balance">{title}</p>
        {children && <div className="mt-5 text-lg">{children}</div>}
      </div>
    </div>
  );
}
