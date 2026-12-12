import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/HeroCarousel";
import SalaryHeroBox from "@/components/SalaryHeroBox";
import ToolsDirectory, { type DirectoryTool } from "@/components/ToolsDirectory";
import Flag from "@/components/Flag";
import { SSP_GUIDES } from "@/components/GuideSections";
import { pageMetadata } from "@/utils/metadata";
import { AppConfig } from "@/utils/AppConfig";
import { TOOLS_INDEX } from "@/lib/tools-index";
import { formatDateGB } from "@/lib/blog/format";
import { listPublishedBlogPosts } from "@/lib/blog/queries";

export const metadata = pageMetadata(
  "/",
  "UK Payroll Calculators — UK employer & payroll calculators",
  "Free UK payroll calculators: SSP, employer NI, take-home pay, payslip generator, tax code checker, annual leave, overtime and IR35 — April 2026 rules.",
);

// ISR (7 days): only the "Latest from the blog" strip reads the database;
// admin publishes revalidate the affected paths on save
// (saveBlogPostAction → revalidatePath — there is no deploy hook), so a
// new post appears on publish — anything changed without a save shows
// within the week. Repeat hits stop re-reading blog_posts on every
// request (Vercel CPU cost, 2026-11-12).
export const revalidate = 604800;

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: AppConfig.name,
  url: AppConfig.siteUrl,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "UK Payroll Calculators",
  url: "https://payrollcalc.co.uk",
};


const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  className: "h-6 w-6",
  "aria-hidden": true,
} as const;

function SspIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

function NoticeIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function ProRataIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v9h9" />
    </svg>
  );
}

function EmployerNiIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  );
}

function EmployerCostIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18" />
    </svg>
  );
}

function MaternityIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 20.5s-7-4.6-9-9A5.2 5.2 0 0 1 12 6.4a5.2 5.2 0 0 1 9 5.1c-2 4.4-9 9-9 9z" />
    </svg>
  );
}

function NhsPayIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

function VatIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="8" cy="8" r="2.4" />
      <circle cx="16" cy="16" r="2.4" />
      <path d="M17.5 5.5L6.5 18.5" />
    </svg>
  );
}

function AnnuityIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 20h16M7 20v-5M11 20v-9M15 20v-7M19 20V7" />
    </svg>
  );
}

function ChildcareIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 20c.8-3.6 3.4-5.4 6.5-5.4s5.7 1.8 6.5 5.4" />
    </svg>
  );
}

function DrawdownIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 5v14h16" />
      <path d="M7 15l3.5-4 3 2.5L18 8" />
      <path d="M15.5 8H18v2.5" />
    </svg>
  );
}

function ProRataHolidayIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M8 16h5" />
    </svg>
  );
}

function TermTimeIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 4L2 9l10 5 10-5-10-5z" />
      <path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" />
    </svg>
  );
}

function PaternityIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <circle cx="17.2" cy="9.5" r="2.3" />
      <path d="M16 15.2c2.3.3 3.9 1.9 4.4 4.3" />
    </svg>
  );
}

function MaternityPayIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="6.5" r="2.8" />
      <path d="M5.5 20.5c.7-4 3.2-6 6.5-6s5.8 2 6.5 6" />
      <path d="M12 11.2c.9 1 1.4 2 1.4 3" />
    </svg>
  );
}

function SplIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="7" cy="7" r="2.6" />
      <circle cx="17" cy="7" r="2.6" />
      <path d="M2.5 20c.5-3.4 2.2-5 4.5-5s4 1.6 4.5 5M13 20c.5-3.4 2.2-5 4.5-5s4 1.6 4.5 5" />
    </svg>
  );
}

function NeonatalIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.7 5c1.7 0 3.3.9 4.3 2.4C13 5.9 14.6 5 16.3 5c2.3 0 4.2 2 4.2 4.6 0 3.7-3.5 6.9-8.5 10.9z" />
    </svg>
  );
}

function RedundancyIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M9 8V6a3 3 0 016 0v2M3 13h18" />
    </svg>
  );
}

function HolidayPayIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="8" cy="7.5" r="3" />
      <path d="M8 2v1.5M2.5 7.5H4M3.6 3.6l1 1M12.4 3.6l-1 1" />
      <path d="M3 20c3-2.2 6 2.2 9 0s6 2.2 9 0" />
    </svg>
  );
}

function TakeHomeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12l6.5-6.5M8.6 9.4h.01M15.4 14.6h.01" />
    </svg>
  );
}

function PayslipIcon() {
  return (
    <svg {...iconProps}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

function InvoiceIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6 2.5h8L18.5 7v14.5h-12.5z" />
      <path d="M13.5 2.5V7H18.5" />
      <path d="M9 11.5h6.5M9 15h6.5M9 18.5h4" />
    </svg>
  );
}

function SideHustleIcon() {
  return (
    <svg {...iconProps}>
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      <path d="M3.5 7.5h17V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z" />
      <path d="M3.5 12.5h17" />
    </svg>
  );
}

function SecondJobIcon() {
  return (
    <svg {...iconProps}>
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5" />
      <path d="M3.5 7.5h17V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z" />
      <path d="M3.5 12.5h17" />
      <path d="M12 10.8v3.4M10.3 12.5h3.4" />
    </svg>
  );
}

function SalaryComparisonIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3.5 20.5h17" />
      <path d="M6.5 20.5v-6" />
      <path d="M12 20.5V6.5" />
      <path d="M17.5 20.5v-9.5" />
    </svg>
  );
}

function DividendTaxIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 6.8v10.4M15 8.6c-.6-.8-1.7-1.2-3-1.2-1.9 0-3.2 1-3.2 2.3 0 3 6.4 1.7 6.4 4.6 0 1.3-1.4 2.3-3.2 2.3-1.4 0-2.6-.5-3.3-1.4" />
    </svg>
  );
}

function CorporationTaxIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 20.5h16.5" />
      <path d="M5.5 20.5V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15.5" />
      <path d="M14.5 9.5h4a1 1 0 0 1 1 1v10" />
      <path d="M8 8h3.5M8 11.5h3.5M8 15h3.5" />
    </svg>
  );
}

function PayRiseIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 20h16" />
      <path d="M5 20v-4h4.5v-4H14V8h5" />
      <path d="M16.5 5.5H19V8" />
    </svg>
  );
}

function SalarySacrificeIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3v3M12 18v3M16.5 6.5c-.8-1-2.4-1.5-4.5-1.5-3 0-5 1.6-5 4 0 5.5 10 2.5 10 7 0 2.4-2 4-5 4-2.1 0-3.7-.6-4.5-1.6" />
    </svg>
  );
}

function StudentLoanIcon() {
  return (
    <svg {...iconProps}>
      <path d="M22 9L12 4 2 9l10 5 10-5z" />
      <path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5" />
    </svg>
  );
}

function TeachingIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
    </svg>
  );
}

function UmbrellaIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z" />
      <path d="M12 12v6a2.5 2.5 0 0 0 5 0" />
    </svg>
  );
}

function CapitalGainsIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-5 3 3 5-7" />
      <path d="M19 6h-3M19 6v3" />
    </svg>
  );
}

function TaxCodeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3M8.8 11l1.7 1.7 3-3.2" />
    </svg>
  );
}

function AnnualLeaveIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  );
}

function OvertimeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2.5M9 2.5h6" />
    </svg>
  );
}

function Ir35Icon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3v18M5 7l7-4 7 4M3 13l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" />
      <path d="M8 21h8" />
    </svg>
  );
}

function ScotlandIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 5h16v14H4z" />
      <path d="M4 5l16 14M20 5L4 19" />
    </svg>
  );
}

function MonthlyIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 6h16v14H4z" />
      <path d="M4 10h16" />
      <path d="M8 3v4M16 3v4" />
      <path d="M8 15h3" />
    </svg>
  );
}

function CisIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 21h18" />
      <path d="M5 21v-8l7-6 7 6v8" />
      <path d="M10 21v-5h4v5" />
    </svg>
  );
}

function PilonIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6M9 16h6" />
    </svg>
  );
}

function BonusIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 11h16v10H4z" />
      <path d="M3 7h18v4H3z" />
      <path d="M12 7v14" />
      <path d="M12 7a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 7a3 3 0 1 0-3-3c0 2 3 3 3 3z" />
    </svg>
  );
}

function TexasIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3.5l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8L8 13.5 3.7 9.5l5.8-.7z" />
    </svg>
  );
}

function OhioIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4v2.5M12 17.5V20M4 12h2.5M17.5 12H20" />
    </svg>
  );
}

function ColoradoIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 19l6-11 4 6 3-4 5 9z" />
      <path d="M3 21h18" />
    </svg>
  );
}

function ArizonaIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="13" r="4" />
      <path d="M12 4v2M5.5 7l1.5 1.5M18.5 7L17 8.5M3 20h18M6 16.5h12" />
    </svg>
  );
}

function FloridaIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="8" cy="8" r="2.6" />
      <path d="M3 16c2.5-2 5-2 7.5 0s5 2 7.5 0M3 20c2.5-2 5-2 7.5 0s5 2 7.5 0" />
    </svg>
  );
}

function IllinoisIcon() {
  return (
    <svg {...iconProps}>
      <path d="M5 21V8h5v13M10 21V4h6v17M16 21V11h3v10M3 21h18" />
      <path d="M12.5 8h.01M12.5 12h.01M7.5 12h.01M7.5 16h.01" />
    </svg>
  );
}

function NorthCarolinaIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 11l18-7-7 18-2-8z" />
      <path d="M12 14l9-10" />
    </svg>
  );
}

function PennsylvaniaIcon() {
  return (
    <svg {...iconProps}>
      <path d="M7 4h10l2 17H5z" />
      <path d="M9.5 9h5" />
    </svg>
  );
}

function NewJerseyIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 17h18M5 17v-6M19 17v-6M5 11c4-3.5 10-3.5 14 0M9 17v-4M15 17v-4" />
    </svg>
  );
}

function OregonIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3l5 8h-3l4 7H6l4-7H7z" />
      <path d="M12 18v3" />
    </svg>
  );
}

function AuIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="8" cy="8" r="2.4" />
      <circle cx="16" cy="16" r="2.4" />
      <path d="M17 5L7 19" />
    </svg>
  );
}

function SwissIcon() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

function CmsIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M15.5 5.5h5M15.5 9.5h5M15.5 13.5h3" />
    </svg>
  );
}

function GuideIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
    </svg>
  );
}

function ConverterIcon() {
  return (
    <svg {...iconProps}>
      <path d="M4 7h13M13 3.5L16.5 7 13 10.5" />
      <path d="M20 17H7M11 13.5L7.5 17l3.5 3.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      className="h-4 w-4 text-brand-700 dark:text-brand-300"
      aria-hidden
    >
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

// Card icons stay a presentation choice in this file: each tool
// that was on the homepage before the registry migration keeps the
// icon it had, and a tool with no entry here falls back to its
// category's default icon — so a new tool never needs an icon
// edit to appear in the directory below.
const ICON_BY_HREF: Record<string, React.ReactNode> = {
  "/ssp-calculator": <SspIcon />,
  "/notice-period-calculator": <NoticeIcon />,
  "/pro-rata-salary-calculator": <ProRataIcon />,
  "/employer-national-insurance-calculator": <EmployerNiIcon />,
  "/employer-cost-calculator": <EmployerCostIcon />,
  "/p11d-calculator": <EmployerCostIcon />,
  "/small-employers-relief-calculator": <EmployerNiIcon />,
  "/nhs-maternity-pay-calculator": <MaternityIcon />,
  "/nhs-pay-calculator": <NhsPayIcon />,
  "/nhs-band-2-pay": <NhsPayIcon />,
  "/nhs-band-3-pay": <NhsPayIcon />,
  "/nhs-band-4-pay": <NhsPayIcon />,
  "/nhs-band-5-pay": <NhsPayIcon />,
  "/nhs-band-6-pay": <NhsPayIcon />,
  "/nhs-band-7-pay": <NhsPayIcon />,
  "/nhs-band-8a-pay": <NhsPayIcon />,
  "/teaching-pay-calculator": <TeachingIcon />,
  "/paternity-pay-calculator": <PaternityIcon />,
  "/maternity-pay-calculator": <MaternityPayIcon />,
  "/shared-parental-leave-calculator": <SplIcon />,
  "/neonatal-care-pay-calculator": <NeonatalIcon />,
  "/redundancy-pay-calculator": <RedundancyIcon />,
  "/pilon-calculator": <PilonIcon />,
  "/holiday-pay-calculator": <HolidayPayIcon />,
  "/40k-after-tax-uk": <TakeHomeIcon />,
  "/take-home-pay-calculator": <TakeHomeIcon />,
  "/stamp-duty-calculator": <CisIcon />,
  "/payslip-generator": <PayslipIcon />,
  "/free-invoice-generator-uk": <InvoiceIcon />,
  "/hmrc-tax-code-checker": <TaxCodeIcon />,
  "/marriage-allowance-calculator": <MaternityIcon />,
  "/side-hustle-tax-calculator-uk": <SideHustleIcon />,
  "/self-employed-tax-calculator": <SideHustleIcon />,
  "/second-job-tax-calculator": <SecondJobIcon />,
  "/salary-comparison-calculator": <SalaryComparisonIcon />,
  "/dividend-tax-calculator": <DividendTaxIcon />,
  "/corporation-tax-calculator": <CorporationTaxIcon />,
  "/adjusted-net-income-calculator": <TaxCodeIcon />,
  "/income-tax-bands": <SalaryComparisonIcon />,
  "/tapered-annual-allowance-calculator": <DrawdownIcon />,
  "/annual-leave-calculator": <AnnualLeaveIcon />,
  "/nhs-annual-leave-calculator": <AnnualLeaveIcon />,
  "/overtime-calculator": <OvertimeIcon />,
  "/minimum-wage-calculator": <Ir35Icon />,
  "/hourly-rate-converter": <ConverterIcon />,
  "/day-rate-calculator": <PayRiseIcon />,
  "/ir35-calculator": <Ir35Icon />,
  "/cis-deduction-calculator": <CisIcon />,
  "/salary-calculator-scotland": <ScotlandIcon />,
  "/monthly-salary-calculator": <MonthlyIcon />,
  "/vat-calculator": <VatIcon />,
  "/annuity-calculator": <AnnuityIcon />,
  "/childcare-calculator": <ChildcareIcon />,
  "/child-benefit-calculator": <PaternityIcon />,
  "/council-energy-support-finder": <CisIcon />,
  "/pension-drawdown-calculator": <DrawdownIcon />,
  "/pro-rata-holiday-calculator": <ProRataHolidayIcon />,
  "/term-time-pay-calculator": <TermTimeIcon />,
  "/payslip-calculator": <PayslipIcon />,
  "/reverse-salary-calculator": <TakeHomeIcon />,
  "/pay-rise-calculator": <PayRiseIcon />,
  "/bonus-tax-calculator": <BonusIcon />,
  "/salary-sacrifice-calculator": <SalarySacrificeIcon />,
  "/student-loan-repayment-calculator": <StudentLoanIcon />,
  "/umbrella-company-calculator": <UmbrellaIcon />,
  "/capital-gains-tax-calculator": <CapitalGainsIcon />,
  "/stone-to-kg-converter": <ConverterIcon />,
  "/kg-to-stone-converter": <ConverterIcon />,
  "/miles-to-km-converter": <ConverterIcon />,
  "/cm-to-inches-converter": <ConverterIcon />,
  "/litres-to-gallons-converter": <ConverterIcon />,
  "/cms-calculator": <CmsIcon />,
  "/us/texas-paycheck-calculator": <TexasIcon />,
  "/us/ohio-paycheck-calculator": <OhioIcon />,
  "/us/colorado-paycheck-calculator": <ColoradoIcon />,
  "/us/arizona-paycheck-calculator": <ArizonaIcon />,
  "/us/florida-paycheck-calculator": <FloridaIcon />,
  "/us/illinois-paycheck-calculator": <IllinoisIcon />,
  "/us/north-carolina-paycheck-calculator": <NorthCarolinaIcon />,
  "/us/pennsylvania-paycheck-calculator": <PennsylvaniaIcon />,
  "/us/new-jersey-paycheck-calculator": <NewJerseyIcon />,
  "/us/oregon-paycheck-calculator": <OregonIcon />,
  "/au/tax-rate-calculator": <AuIcon />,
  "/salary-calculator-switzerland": <SwissIcon />,
};

const CATEGORY_DEFAULT_ICON: Record<string, React.ReactNode> = {
  "Pay & Salary": <PayslipIcon />,
  "Tax & HMRC": <TaxCodeIcon />,
  "Family & Baby": <MaternityIcon />,
  "Money & Finance": <AnnuityIcon />,
  "Business Tools": <EmployerCostIcon />,
  Converters: <ConverterIcon />,
  Scotland: <ScotlandIcon />,
  US: <TexasIcon />,
  Australia: <AuIcon />,
  Switzerland: <SwissIcon />,
};

// The all-calculators directory: every tool on the homepage in one
// searchable, chip-filtered list (the ToolsDirectory client
// component filters it entirely in the browser — the list is
// rendered into the static page, no search endpoint exists).
// Registry-driven (owner order 29 Nov 2026): the list is built
// from TOOLS_INDEX, so a tool added to AppConfig.nav — with its
// category in the registry — appears here automatically, in its
// category, with its card copy from CARD_COPY_BY_HREF. No
// hand-edited list remains on the homepage.
const DIRECTORY_TOOLS: DirectoryTool[] = TOOLS_INDEX.map((tool) => ({
  href: tool.href,
  title: tool.cardTitle,
  description: tool.description,
  audience: tool.audience,
  linkText: tool.linkText,
  category: tool.category,
  country: tool.country,
  icon:
    ICON_BY_HREF[tool.href] ??
    CATEGORY_DEFAULT_ICON[tool.category] ??
    <GuideIcon />,
}));

const TRUST_POINTS = [
  "Free to use",
  "No sign-up needed",
  "Shows its working",
  "April 2026 rules",
];

const STEPS = [
  {
    title: "Enter your numbers",
    text: "Your own pay, hours or dates — each calculator starts from the figures in front of you.",
  },
  {
    title: "See the working",
    text: "Rates, thresholds and rules are shown step by step, so you can check every figure yourself.",
  },
  {
    title: "Use the result",
    text: "Weekly rates, daily rates and totals you can take straight into payroll or a conversation.",
  },
];

export default async function HomePage() {
  const latestPosts = await listPublishedBlogPosts()
    .then((posts) => posts.slice(0, 2))
    .catch(() => []);

  return (
    <div className="space-y-10 sm:space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      {/* Full-screen hero (owner order 9 Nov 2026, evening —
          "carousel full screen par show hon laptop"): the section
          breaks out of <main>'s centred max-w-6xl column to the
          full viewport width (w-[100vw] + the centring negative
          margin; global.css clips any scrollbar-width overshoot
          on body so no horizontal scrollbar can appear), the
          negative top margin cancels <main>'s py-8/sm:py-12 so
          the hero starts directly under the sticky h-16 header,
          and min-height fills most of the first screen. Reduced
          19 Nov 2026 (desktop/mobile-friendly audit): the hero no
          longer stretches to the full first screen (100svh left
          large empty bands above and below the centred copy on
          tall screens) — it is now 78svh less the header, sized
          to the copy it holds. No rounded card, no side
          margins: the carousel photos run edge to edge, with the
          copy centred over them in its own readable column. */}
      <section className="relative -mt-8 ml-[calc(50%-50vw)] flex min-h-[calc(78svh-4rem)] w-[100vw] flex-col justify-center overflow-hidden px-4 py-12 text-center sm:-mt-12 sm:px-8 sm:py-16">
        {/* Background photo carousel: full-screen UK photos
            crossfade behind the hero copy (see HeroCarousel). */}
        <HeroCarousel />
        <div className="relative z-10 space-y-6">
        <p className="inline-block rounded-full border border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/30 px-3 py-1 text-xs font-semibold tracking-wide text-brand-800 dark:text-brand-300 uppercase">
          Built on the April 2026 rules
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
          UK payroll,{" "}
          <span className="text-brand-700 dark:text-brand-300">worked out properly.</span>
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          Free calculators for UK statutory payments, built on the April 2026
          rules. Each calculator shows its working from your own numbers —
          weekly rates, daily rates and totals — so you can see exactly how a
          figure is reached before it goes anywhere near payroll.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/ssp-calculator"
            className="rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800"
          >
            Try the SSP calculator
          </Link>
          <Link
            href="#calculators"
            className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 shadow-sm transition hover:border-brand-300 dark:hover:border-brand-700 hover:text-brand-800 dark:hover:text-brand-300"
          >
            Browse all calculators
          </Link>
        </div>
        <SalaryHeroBox />
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-sm font-medium text-slate-600 dark:text-slate-300">
          {TRUST_POINTS.map((point) => (
            <li key={point} className="flex items-center gap-1.5">
              <CheckIcon />
              {point}
            </li>
          ))}
        </ul>
        </div>
      </section>

      <section id="calculators" className="scroll-mt-32">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          The calculators <Flag flag="🇬🇧" />
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Every calculator and converter on the hub in one list —
          search by name or keyword, or filter by category. The
          Scotland, US, Australia and Switzerland tools are in the
          same list, under their own country sections. Planning a
          pay run? Start with the{" "}
          <Link href="/payroll-cut-off-date-calculator" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:text-brand-300">
            payroll cut off date calculator
          </Link>{" "}
          for your cut-off, BACS submission and pay dates across the
          next 12 runs.
        </p>
        <div className="mt-6">
          <ToolsDirectory tools={DIRECTORY_TOOLS} />
        </div>
      </section>

      <section id="guides" className="scroll-mt-32">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          SSP guides
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Straight answers to the sick-pay questions employers and employees
          actually ask — what SSP is, how much it pays, the current rate,
          and how the calculation works.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {SSP_GUIDES.map((guide) => (
            // All five cards are equal half-width cards
            // (friendly-fix, 19 Nov 2026): the odd fifth card
            // used to stretch across the full row as a wide
            // feature card; it now takes a natural half-width
            // slot in the last row, like the other four.
            <Link
              key={guide.href}
              href={guide.href}
              className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md"
            >
              <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
                <GuideIcon />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                  {guide.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {guide.description}
                </p>
                <span className="mt-3 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300 group-hover:text-brand-800 dark:hover:text-brand-300">
                  Read the guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="scroll-mt-32">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          More guides
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {/* Single guide in a 2-column grid: the card spans the
              full row as a wide feature card (icon left, text right
              from sm up) so the section never looks half-empty. */}
          <Link
            href="/best-hr-software-for-small-business-uk"
            className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md sm:col-span-2 sm:flex sm:items-start sm:gap-5"
          >
            <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm sm:mb-0">
              <GuideIcon />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                Best HR Software for Small Business UK
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                The quick shortlist: five systems on one page — who
                each one suits, in one line each. For full prices and
                limits, see the in-depth blog guide.
              </p>
              <span className="mt-3 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300 group-hover:text-brand-800 dark:hover:text-brand-300">
                Read the guide →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {latestPosts.length > 0 && (
        <section className="scroll-mt-32">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Latest from the blog
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md"
              >
                {post.cover_image_url && (
                  <Image
                    src={post.cover_image_url}
                    alt={post.title}
                    width={1280}
                    height={720}
                    className="aspect-video w-full object-cover"
                  />
                )}
                <div className="p-6">
                  {!post.cover_image_url && (
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-700 text-white shadow-sm">
                      <GuideIcon />
                    </span>
                  )}
                  {post.published_at && (
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {formatDateGB(post.published_at)}
                    </p>
                  )}
                  <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {post.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {post.description}
                  </p>
                  <span className="mt-3 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300 group-hover:text-brand-800 dark:hover:text-brand-300">
                    Read the guide →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-6">
            <Link
              href="/blog"
              className="text-sm font-semibold text-brand-700 dark:text-brand-300 hover:text-brand-800 dark:hover:text-brand-300"
            >
              View all articles →
            </Link>
          </p>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          How it works
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 dark:bg-brand-900/30 text-sm font-bold text-brand-800 dark:text-brand-300">
                {i + 1}
              </span>
              <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-slate-50">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
