/**
 * PageShell, shared page layout for `/work/*` case-studies and `/blog/*` articles.
 *
 * Standardises the `<main>` wrapper (background, text color, x-clip), the chrome
 * (case-study `TopBar` OR portfolio `Nav` + `SiteFooter`), and vertical spacing
 * so leaf routes only need to render their content.
 *
 * Variants:
 *   - "case-study", fixed portfolio Nav on top + sticky TopBar (case-study
 *     `Case Study · {name}` label and realtime stats), no footer.
 *   - "blog"      , portfolio Nav across the top, SiteFooter at the bottom.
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
    <main id="content" tabIndex={-1} className={cn(mainClass, "focus:outline-none")}>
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
  // Nav is fixed to the top (53px tall on mobile, 61px on sm+), so the main
  // flow needs matching top padding and the sticky TopBar sticks just below
  // the nav instead of the viewport edge.
  return (
    <main id="content" tabIndex={-1} className={cn(mainClass, "pt-[53px] sm:pt-[61px] focus:outline-none")}>
      <Nav />
      <TopBar name={name} />
      {children}
      <LikeCTA slug={slug} name={name} />
    </main>
  );
}

