"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AppConfig } from "@/utils/AppConfig";
import Flag from "@/components/Flag";

/**
 * Main navigation with active-page highlighting, rendered inside the
 * BaseTemplate header (desktop bar only; the mobile strip uses
 * MobileNav with the same grouped list).
 *
 * Layout: a fixed visible pill set + a "Calculators" mega menu + Blog.
 * The mega menu follows the pattern proven on PakkiNaukri: one wide
 * panel holding EVERY calculator, grouped by country (UK / US / AU),
 * each row with its own icon and country flag, plus a Guides column.
 * Before this, Employer Cost, IR35, Texas and AU had no desktop nav
 * entry at all — the old "More" dropdown held only five UK tools.
 * Groups are derived from AppConfig.nav by flag, so a new calculator
 * lands in the right country group automatically.
 *
 * The visible set (4 pills + Calculators + Blog) stays inside what
 * the header leaves for the nav at 1280px — with 6 pills the row
 * overflowed on smaller laptop screens and pushed the header's
 * "Try SSP" button off the right edge (owner report, 24 Nov 2026);
 * the two pills removed here (Tax Code Checker, Annual Leave) live
 * in the mega menu instead. The panel is width-capped to the
 * viewport, so neither can push the page sideways.
 */
const VISIBLE_HREFS = [
  "/ssp-calculator",
  "/40k-after-tax-uk",
  "/payslip-generator",
  "/overtime-calculator",
];

const PILL_CLASS =
  "rounded-full px-2 py-2 text-[13px] font-medium whitespace-nowrap text-slate-600 dark:text-slate-300 transition hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-brand-800 dark:hover:text-brand-300";
const PILL_ACTIVE_CLASS =
  "rounded-full bg-brand-50 dark:bg-brand-900/30 px-2 py-2 text-[13px] font-semibold whitespace-nowrap text-brand-800 dark:text-brand-300";

type NavItem = (typeof AppConfig.nav)[number];

const GROUP_HEADING_CLASS =
  "px-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500";

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Desktop hover (owner order 2026-11-11): the panel opens when the
  // pointer moves onto the Calculators item and closes shortly after
  // it leaves. The short delay forgives diagonal pointer travel, and
  // the click toggle stays for touch laptops and keyboard users.
  // handleEnter is bound to mouseover as well as mouseenter: mouseover
  // bubbles from every child, so re-entering the panel after brushing
  // the dead strip beside the button always cancels a pending close.
  const handleEnter = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };
  const handleLeave = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 250);
  };

  const itemByHref = (href: string) =>
    AppConfig.nav.find((item) => item.href === href);
  const visible = VISIBLE_HREFS.map(itemByHref).filter(
    (item): item is NavItem => Boolean(item),
  );
  const blog = itemByHref("/blog");

  const ukItems = AppConfig.nav.filter((item) => item.flag === "🇬🇧");
  const usItems = AppConfig.nav.filter((item) => item.flag === "🇺🇸");
  const auItems = AppConfig.nav.filter((item) => item.flag === "🇦🇺");
  const chItems = AppConfig.nav.filter((item) => item.flag === "🇨🇭");
  const sctItems = AppConfig.nav.filter((item) => item.flag === "🏴󠁧󠁢󠁳󠁣󠁴󠁿");
  const calculatorHrefs = new Set(
    [...ukItems, ...sctItems, ...usItems, ...auItems, ...chItems].map((item) => item.href),
  );
  const panelActive = calculatorHrefs.has(pathname);

  // Close on navigation (also covers a panel link being clicked).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on outside click and on Escape while the panel is open.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open ]);

  const renderPill = (item: NavItem) => {
    const active = pathname === item.href;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          className={active ? PILL_ACTIVE_CLASS : PILL_CLASS}
        >
          {item.label}
        </Link>
      </li>
    );
  };

  const renderPanelLink = (item: NavItem) => {
    const active = pathname === item.href;
    return (
      <li key={item.href} role="none">
        <Link
          href={item.href}
          role="menuitem"
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={
            active
              ? "flex items-center gap-2 rounded-lg bg-brand-50 px-2 py-1.5 text-[13px] font-semibold text-brand-800 dark:bg-brand-900/30 dark:text-brand-300"
              : "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-brand-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-brand-300"
          }
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-sm dark:bg-slate-800"
          >
            {item.icon}
          </span>
          <span className="min-w-0 leading-snug">{item.label}</span>
          {item.flag ? (
            <span aria-hidden="true" className="ml-auto shrink-0 pl-2">
              <Flag
                flag={item.flag}
                className="block h-4 w-6 rounded-[2px] object-cover"
              />
            </span>
          ) : null}
        </Link>
      </li>
    );
  };

  return (
    <ul className="flex flex-nowrap items-center gap-0.5">
      {visible.map(renderPill)}

      <li
        ref={panelRef}
        className="relative"
        onMouseEnter={handleEnter}
        onMouseOver={handleEnter}
        onMouseLeave={handleLeave}
      >
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className={`flex items-center gap-1 ${panelActive ? PILL_ACTIVE_CLASS : PILL_CLASS}`}
        >
          Calculators
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1-.02-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {open && (
          <div className="fixed top-16 left-1/2 z-50 w-[min(62rem,calc(100vw-3rem))] -translate-x-1/2 pt-2">
            <div
              role="menu"
              aria-label="All calculators by country"
              className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
            <div className="grid grid-cols-4 gap-6 p-5">
              <div className="col-span-2">
                <p className={GROUP_HEADING_CLASS}>UK Calculators <Flag flag="🇬🇧" /></p>
                <ul className="mt-2 grid grid-cols-2 gap-x-3">
                  {ukItems.map(renderPanelLink)}
                </ul>
              </div>

              <div>
                <p className={GROUP_HEADING_CLASS}>Scotland Calculators <Flag flag="🏴󠁧󠁢󠁳󠁣󠁴󠁿" /></p>
                <ul className="mt-2">{sctItems.map(renderPanelLink)}</ul>
                <p className={`${GROUP_HEADING_CLASS} mt-5`}>
                  US Calculators <Flag flag="🇺🇸" />
                </p>
                <ul className="mt-2">{usItems.map(renderPanelLink)}</ul>
                <p className={`${GROUP_HEADING_CLASS} mt-5`}>
                  AU Calculators <Flag flag="🇦🇺" />
                </p>
                <ul className="mt-2">{auItems.map(renderPanelLink)}</ul>
                <p className={`${GROUP_HEADING_CLASS} mt-5`}>
                  CH Calculators <Flag flag="🇨🇭" />
                </p>
                <ul className="mt-2">{chItems.map(renderPanelLink)}</ul>
                <p className="px-2 pt-4 text-xs leading-relaxed text-slate-400 dark:text-slate-500">
                  New calculators are added as each country&apos;s rules
                  are verified.
                </p>
              </div>

              <div>
                <p className={GROUP_HEADING_CLASS}>Guides</p>
                <ul className="mt-2">
                  {AppConfig.guides.map((guide) => {
                    const active = pathname === guide.href;
                    return (
                      <li key={guide.href} role="none">
                        <Link
                          href={guide.href}
                          role="menuitem"
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={
                            active
                              ? "block rounded-lg bg-brand-50 px-2 py-1.5 text-[13px] font-semibold text-brand-800 dark:bg-brand-900/30 dark:text-brand-300"
                              : "block rounded-lg px-2 py-1.5 text-[13px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-brand-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-brand-300"
                          }
                        >
                          {guide.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
              Every calculator is free to use — no sign-up, built on the
              April 2026 rules.
            </p>
            </div>
          </div>
        )}
      </li>

      {blog && renderPill(blog)}
    </ul>
  );
}
