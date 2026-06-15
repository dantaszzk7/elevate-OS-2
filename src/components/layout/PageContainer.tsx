// src/components/layout/PageContainer.tsx

import { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  wide?: boolean;
};

export function PageContainer({
  children,
  title,
  subtitle,
  actions,
  wide = false,
}: PageContainerProps) {
  return (
    <section className="w-full min-w-0 space-y-6">
      {(title || subtitle || actions) && (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            {title && (
              <h1 className="text-2xl font-bold tracking-tight text-white">
                {title}
              </h1>
            )}

            {subtitle && (
              <p className="mt-1 text-sm text-slate-400">
                {subtitle}
              </p>
            )}
          </div>

          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}

      <div
        className={
          wide
            ? "w-full overflow-x-auto pb-4 elevate-scrollbar"
            : "w-full min-w-0"
        }
      >
        <div className={wide ? "min-w-[1180px]" : "w-full min-w-0"}>
          {children}
        </div>
      </div>
    </section>
  );
}
