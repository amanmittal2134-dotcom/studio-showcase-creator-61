/**
 * PageShell — shared page layout for `/work/*` case-studies and `/blog/*` articles.
 *
 * Standardises the `<main>` wrapper (background, text color, x-clip), the chrome
 * (case-study `TopBar` OR portfolio `Nav` + `SiteFooter`), and vertical spacing
 * so leaf routes only need to render their content.
 *
 * Variants:
 *   - "case-study" — sticky TopBar with a "Case Study · {name}" label, no footer.
 *   - "blog"       — portfolio Nav across the top, SiteFooter at the bottom.
 */
import type { ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { TopBar } from "@/components/case-study/TopBar";
import { LikeCTA } from "@/components/case-study/LikeCTA";
import { Nav } from "@/components/portfolio/Nav";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { cn } from "@/lib/utils";

type PageShellProps =
  | {
      variant: "case-study";
      /** Case-study name rendered in the sticky TopBar. */
      name: string;
      className?: string;
      children: ReactNode;
    }
  | {
      variant: "blog";
      className?: string;
      children: ReactNode;
    };

export function PageShell(props: PageShellProps) {
  const mainClass = cn(
    "bg-background text-foreground overflow-x-clip",
    props.className,
  );

  if (props.variant === "case-study") {
    return <CaseStudyShell {...props} mainClass={mainClass} />;
  }

  return (
    <main className={mainClass}>
      <Nav />
      {props.children}
      <SiteFooter />
    </main>
  );
}

function CaseStudyShell({
  name,
  children,
  mainClass,
}: {
  name: string;
  children: ReactNode;
  mainClass: string;
}) {
  const { pathname } = useLocation();
  const slug = pathname.split("/").filter(Boolean).pop() ?? name.toLowerCase();
  return (
    <main className={mainClass}>
      <TopBar name={name} />
      {children}
      <LikeCTA slug={slug} name={name} />
    </main>
  );
}

