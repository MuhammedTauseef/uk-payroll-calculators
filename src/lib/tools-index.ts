import { AppConfig } from "@/utils/AppConfig";

/**
 * The static tools index (UX Phase 3, 2026-11-20): every calculator
 * and converter with its category and search keywords, derived from
 * AppConfig.nav so a tool added to the nav appears here — and in the
 * sidebar and the header search — automatically.
 *
 * This is plain build-time data. It ships inside the client bundle
 * for the sidebar and the search box, so searching costs no server
 * work at all: no API route, no per-keystroke request. Blog articles
 * are the one thing this file cannot know (they live in the
 * database); the search box adds them client-side from the sitemap
 * the site already publishes.
 *
 * Categories follow the grouped layout the owner settled on
 * 22 Nov 2026 (the Tiny Calculators directory pattern): Pay &
 * Salary, Tax & HMRC, Family & Baby, Money & Finance, Business
 * Tools and Converters, then the US, Australia and Switzerland
 * tools under their own country names.
 */
export const TOOL_CATEGORY_ORDER = [
  "Pay & Salary",
  "Tax & HMRC",
  "Family & Baby",
  "Money & Finance",
  "Business Tools",
  "Converters",
  "Scotland",
  "US",
  "Australia",
  "Switzerland",
] as const;

/**
 * Country-first grouping (owner order 29 Nov 2026 — "har tool
 * apni country mai jay"): every surface that groups tools — the
 * homepage directory and the footer — renders these country
 * sections in this order, with the category groups inside the UK
 * section. A tool's country comes from its category: the four
 * country categories are countries in their own right, everything
 * else is UK, so a Scottish tool can never land under the UK
 * heading.
 */
export const COUNTRY_ORDER = [
  "UK",
  "Scotland",
  "US",
  "Australia",
  "Switzerland",
] as const;

export const COUNTRY_FLAGS: Record<string, string> = {
  UK: "🇬🇧",
  Scotland: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  US: "🇺🇸",
  Australia: "🇦🇺",
  Switzerland: "🇨🇭",
};

/**
 * Flags shown before the country-category headings in the
 * homepage directory (the Scotland, US, Australia and Switzerland tools
 * sit under their country names; the UK groups sit under the
 * homepage's "The calculators 🇬🇧" heading).
 */
export const CATEGORY_FLAGS: Record<string, string> = {
  US: "🇺🇸",
  Australia: "🇦🇺",
  Switzerland: "🇨🇭",
  Scotland: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
};

/** Shared with the homepage directory (its original home). */
export const CATEGORY_BY_HREF: Record<string, string> = {
  "/ssp-calculator": "Pay & Salary",
  "/notice-period-calculator": "Business Tools",
  "/pro-rata-salary-calculator": "Pay & Salary",
  "/employer-national-insurance-calculator": "Business Tools",
  "/employer-cost-calculator": "Business Tools",
  "/payroll-cut-off-date-calculator": "Business Tools",
  "/nhs-maternity-pay-calculator": "Family & Baby",
  "/nhs-pay-calculator": "Pay & Salary",
  "/nhs-band-2-pay": "Pay & Salary",
  "/nhs-band-3-pay": "Pay & Salary",
  "/nhs-band-4-pay": "Pay & Salary",
  "/nhs-band-5-pay": "Pay & Salary",
  "/nhs-band-6-pay": "Pay & Salary",
  "/nhs-band-7-pay": "Pay & Salary",
  "/nhs-band-8a-pay": "Pay & Salary",
  "/teaching-pay-calculator": "Pay & Salary",
  "/nhs-annual-leave-calculator": "Pay & Salary",
  "/paternity-pay-calculator": "Family & Baby",
  "/maternity-pay-calculator": "Family & Baby",
  "/shared-parental-leave-calculator": "Family & Baby",
  "/neonatal-care-pay-calculator": "Family & Baby",
  "/redundancy-pay-calculator": "Pay & Salary",
  "/pilon-calculator": "Pay & Salary",
  "/bonus-tax-calculator": "Pay & Salary",
  "/holiday-pay-calculator": "Pay & Salary",
  "/40k-after-tax-uk": "Pay & Salary",
  "/take-home-pay-calculator": "Pay & Salary",
  "/pay-rise-calculator": "Pay & Salary",
  "/payslip-calculator": "Pay & Salary",
  "/reverse-salary-calculator": "Pay & Salary",
  "/salary-calculator-scotland": "Scotland",
  "/monthly-salary-calculator": "Pay & Salary",
  "/payslip-generator": "Pay & Salary",
  "/salary-sacrifice-calculator": "Pay & Salary",
  "/salary-sacrifice-car-calculator": "Pay & Salary",
  "/uk-inflation-calculator": "Money & Finance",
  "/council-tax-calculator": "Money & Finance",
  "/personal-contract-purchase-calculator": "Money & Finance",
  "/student-loan-repayment-calculator": "Pay & Salary",
  "/umbrella-company-calculator": "Business Tools",
  "/capital-gains-tax-calculator": "Tax & HMRC",
  "/stamp-duty-calculator": "Tax & HMRC",
  "/hmrc-tax-code-checker": "Tax & HMRC",
  "/marriage-allowance-calculator": "Tax & HMRC",
  "/side-hustle-tax-calculator-uk": "Tax & HMRC",
  "/second-job-tax-calculator": "Tax & HMRC",
  "/salary-comparison-calculator": "Pay & Salary",
  "/dividend-tax-calculator": "Tax & HMRC",
  "/director-salary-calculator": "Tax & HMRC",
  "/corporation-tax-calculator": "Tax & HMRC",
  "/day-rate-calculator": "Pay & Salary",
  "/free-invoice-generator-uk": "Business Tools",
  "/annual-leave-calculator": "Pay & Salary",
  "/pro-rata-holiday-calculator": "Pay & Salary",
  "/term-time-pay-calculator": "Pay & Salary",
  "/overtime-calculator": "Pay & Salary",
  "/hourly-rate-converter": "Pay & Salary",
  "/ir35-calculator": "Business Tools",
  "/cis-deduction-calculator": "Business Tools",
  "/vat-calculator": "Tax & HMRC",
  "/annuity-calculator": "Money & Finance",
  "/childcare-calculator": "Family & Baby",
  "/council-energy-support-finder": "Family & Baby",
  "/child-benefit-calculator": "Family & Baby",
  "/p11d-calculator": "Business Tools",
  "/minimum-wage-calculator": "Pay & Salary",
  "/self-employed-tax-calculator": "Tax & HMRC",
  "/income-tax-bands": "Tax & HMRC",
  "/small-employers-relief-calculator": "Business Tools",
  "/adjusted-net-income-calculator": "Tax & HMRC",
  "/tapered-annual-allowance-calculator": "Tax & HMRC",
  "/pension-drawdown-calculator": "Money & Finance",
  "/annuity-quote-calculator": "Money & Finance",
  "/immediate-needs-annuity-calculator": "Money & Finance",
  "/fixed-term-annuity-calculator": "Money & Finance",
  "/fixed-term-annuity-comparison": "Money & Finance",
  "/annuity-rate-table": "Money & Finance",
  "/cms-calculator": "Family & Baby",
  "/stone-to-kg-converter": "Converters",
  "/kg-to-stone-converter": "Converters",
  "/miles-to-km-converter": "Converters",
  "/cm-to-inches-converter": "Converters",
  "/litres-to-gallons-converter": "Converters",
  "/miles-per-gallon-calculator": "Converters",
  "/area-calculator": "Converters",
  "/convert-time-difference": "Converters",
  "/settlement-agreement-calculator": "Pay & Salary",
  "/gift-aid-calculator": "Tax & HMRC",
  "/attachment-of-earnings-calculator": "Pay & Salary",
  "/salary-after-tax-30000": "Pay & Salary",
  "/auto-enrolment-calculator": "Pay & Salary",
  "/52-week-holiday-pay-calculator": "Pay & Salary",
  "/salary-overpayment-repayment-calculator": "Pay & Salary",
  "/paid-twice-in-one-month-tax-calculator": "Tax & HMRC",
  "/week-53-payroll-calculator": "Business Tools",
};

/**
 * The related-calculators web (22 Nov 2026): every tool page ends
 * with the standard RelatedCalculators block linking the 3–4
 * tools a visitor to that page is most likely to need next —
 * leave tools to leave tools, converters to converters, employer
 * tools to employer tools. Hand-picked per tool; titles, icons
 * and categories are read from TOOLS_INDEX at render time, so
 * this map only ever holds hrefs.
 */
export const RELATED_BY_HREF: Record<string, string[]> = {
  "/area-calculator": ["/stamp-duty-calculator", "/council-tax-calculator", "/cm-to-inches-converter", "/miles-to-km-converter"],
  "/convert-time-difference": ["/overtime-calculator", "/hourly-rate-converter", "/payroll-cut-off-date-calculator", "/miles-to-km-converter"],
  "/settlement-agreement-calculator": ["/redundancy-pay-calculator", "/pilon-calculator", "/notice-period-calculator", "/holiday-pay-calculator", "/take-home-pay-calculator"],
  "/gift-aid-calculator": ["/adjusted-net-income-calculator", "/income-tax-bands", "/marriage-allowance-calculator", "/take-home-pay-calculator"],
  "/attachment-of-earnings-calculator": ["/payslip-calculator", "/council-tax-calculator", "/take-home-pay-calculator", "/cms-calculator"],
  "/salary-after-tax-30000": ["/take-home-pay-calculator", "/auto-enrolment-calculator", "/student-loan-repayment-calculator", "/monthly-salary-calculator", "/40k-after-tax-uk"],
  "/auto-enrolment-calculator": ["/salary-after-tax-30000", "/salary-sacrifice-calculator", "/employer-cost-calculator", "/pension-drawdown-calculator", "/take-home-pay-calculator"],
  "/52-week-holiday-pay-calculator": ["/holiday-pay-calculator", "/annual-leave-calculator", "/pro-rata-holiday-calculator", "/term-time-pay-calculator", "/overtime-calculator"],
  "/salary-overpayment-repayment-calculator": ["/payslip-calculator", "/take-home-pay-calculator", "/student-loan-repayment-calculator", "/salary-sacrifice-calculator", "/minimum-wage-calculator"],
  "/paid-twice-in-one-month-tax-calculator": ["/payslip-calculator", "/take-home-pay-calculator", "/hmrc-tax-code-checker", "/second-job-tax-calculator", "/student-loan-repayment-calculator"],
  "/week-53-payroll-calculator": ["/payroll-cut-off-date-calculator", "/employer-national-insurance-calculator", "/payslip-generator", "/take-home-pay-calculator", "/student-loan-repayment-calculator"],
  "/salary-sacrifice-car-calculator": [
    "/salary-sacrifice-calculator",
    "/p11d-calculator",
    "/take-home-pay-calculator",
    "/pay-rise-calculator",
    "/minimum-wage-calculator",
    "/miles-per-gallon-calculator",
    "/personal-contract-purchase-calculator",
  ],
  "/miles-per-gallon-calculator": [
    "/litres-to-gallons-converter",
    "/miles-to-km-converter",
    "/cm-to-inches-converter",
    "/stone-to-kg-converter",
    "/salary-sacrifice-car-calculator",
    "/personal-contract-purchase-calculator",
  ],
  "/uk-inflation-calculator": [
    "/pay-rise-calculator",
    "/salary-comparison-calculator",
    "/pension-drawdown-calculator",
    "/annuity-calculator",
    "/take-home-pay-calculator",
    "/council-tax-calculator",
  ],
  "/council-tax-calculator": [
    "/take-home-pay-calculator",
    "/stamp-duty-calculator",
    "/council-energy-support-finder",
    "/uk-inflation-calculator",
    "/monthly-salary-calculator",
    "/child-benefit-calculator",
  ],
  "/personal-contract-purchase-calculator": [
    "/salary-sacrifice-car-calculator",
    "/miles-per-gallon-calculator",
    "/take-home-pay-calculator",
    "/monthly-salary-calculator",
    "/miles-to-km-converter",
    "/p11d-calculator",
  ],
  "/ssp-calculator": [
    "/annual-leave-calculator",
    "/pro-rata-salary-calculator",
    "/holiday-pay-calculator",
    "/employer-cost-calculator",
    "/neonatal-care-pay-calculator",
  ],
  "/notice-period-calculator": [
    "/redundancy-pay-calculator",
    "/pilon-calculator",
    "/employer-cost-calculator",
    "/annual-leave-calculator",
    "/pro-rata-salary-calculator",
  ],
  "/pro-rata-salary-calculator": [
    "/pro-rata-holiday-calculator",
    "/hourly-rate-converter",
    "/term-time-pay-calculator",
    "/annual-leave-calculator",
    "/minimum-wage-calculator",
  ],
  "/employer-national-insurance-calculator": [
    "/employer-cost-calculator",
    "/payslip-generator",
    "/ssp-calculator",
    "/umbrella-company-calculator",
    "/small-employers-relief-calculator",
    "/p11d-calculator",
  ],
  "/employer-cost-calculator": [
    "/employer-national-insurance-calculator",
    "/ssp-calculator",
    "/redundancy-pay-calculator",
    "/payslip-generator",
    "/cis-deduction-calculator",
    "/p11d-calculator",
    "/minimum-wage-calculator",
    "/small-employers-relief-calculator",
    "/payroll-cut-off-date-calculator",
  ],
  "/payroll-cut-off-date-calculator": [
    "/employer-cost-calculator",
    "/payslip-generator",
    "/payslip-calculator",
    "/employer-national-insurance-calculator",
    "/ssp-calculator",
    "/minimum-wage-calculator",
  ],
  "/nhs-maternity-pay-calculator": [
    "/maternity-pay-calculator",
    "/nhs-pay-calculator",
    "/nhs-annual-leave-calculator",
    "/paternity-pay-calculator",
  ],
  "/nhs-pay-calculator": [
    "/nhs-annual-leave-calculator",
    "/nhs-maternity-pay-calculator",
    "/teaching-pay-calculator",
    "/pay-rise-calculator",
    "/nhs-band-5-pay",
    "/nhs-band-7-pay",
  ],
  "/nhs-band-2-pay": [
    "/nhs-pay-calculator",
    "/nhs-band-3-pay",
    "/nhs-band-4-pay",
    "/nhs-annual-leave-calculator",
    "/nhs-maternity-pay-calculator",
  ],
  "/nhs-band-3-pay": [
    "/nhs-pay-calculator",
    "/nhs-band-2-pay",
    "/nhs-band-4-pay",
    "/nhs-annual-leave-calculator",
    "/nhs-maternity-pay-calculator",
  ],
  "/nhs-band-4-pay": [
    "/nhs-pay-calculator",
    "/nhs-band-3-pay",
    "/nhs-band-5-pay",
    "/nhs-annual-leave-calculator",
    "/pay-rise-calculator",
  ],
  "/nhs-band-5-pay": [
    "/nhs-pay-calculator",
    "/nhs-band-4-pay",
    "/nhs-band-6-pay",
    "/nhs-band-7-pay",
    "/nhs-annual-leave-calculator",
    "/nhs-maternity-pay-calculator",
  ],
  "/nhs-band-6-pay": [
    "/nhs-pay-calculator",
    "/nhs-band-5-pay",
    "/nhs-band-7-pay",
    "/nhs-annual-leave-calculator",
    "/pay-rise-calculator",
  ],
  "/nhs-band-7-pay": [
    "/nhs-pay-calculator",
    "/nhs-band-6-pay",
    "/nhs-band-8a-pay",
    "/nhs-annual-leave-calculator",
    "/pay-rise-calculator",
  ],
  "/nhs-band-8a-pay": [
    "/nhs-pay-calculator",
    "/nhs-band-7-pay",
    "/nhs-band-6-pay",
    "/nhs-annual-leave-calculator",
    "/pay-rise-calculator",
  ],
  "/teaching-pay-calculator": [
    "/term-time-pay-calculator",
    "/nhs-pay-calculator",
    "/student-loan-repayment-calculator",
    "/pay-rise-calculator",
  ],
  "/nhs-annual-leave-calculator": [
    "/annual-leave-calculator",
    "/nhs-pay-calculator",
    "/nhs-maternity-pay-calculator",
    "/pro-rata-holiday-calculator",
  ],
  "/paternity-pay-calculator": [
    "/maternity-pay-calculator",
    "/shared-parental-leave-calculator",
    "/nhs-maternity-pay-calculator",
    "/childcare-calculator",
    "/cms-calculator",
    "/neonatal-care-pay-calculator",
    "/small-employers-relief-calculator",
  ],
  "/maternity-pay-calculator": [
    "/paternity-pay-calculator",
    "/shared-parental-leave-calculator",
    "/nhs-maternity-pay-calculator",
    "/childcare-calculator",
    "/annual-leave-calculator",
    "/neonatal-care-pay-calculator",
    "/small-employers-relief-calculator",
    "/child-benefit-calculator",
  ],
  "/shared-parental-leave-calculator": [
    "/maternity-pay-calculator",
    "/paternity-pay-calculator",
    "/childcare-calculator",
    "/adjusted-net-income-calculator",
    "/neonatal-care-pay-calculator",
    "/small-employers-relief-calculator",
  ],
  "/neonatal-care-pay-calculator": [
    "/maternity-pay-calculator",
    "/paternity-pay-calculator",
    "/shared-parental-leave-calculator",
    "/ssp-calculator",
    "/small-employers-relief-calculator",
  ],
  "/redundancy-pay-calculator": [
    "/notice-period-calculator",
    "/pilon-calculator",
    "/employer-cost-calculator",
    "/40k-after-tax-uk",
    "/ssp-calculator",
  ],
  "/pilon-calculator": [
    "/redundancy-pay-calculator",
    "/notice-period-calculator",
    "/payslip-calculator",
    "/40k-after-tax-uk",
    "/employer-cost-calculator",
  ],
  "/bonus-tax-calculator": [
    "/payslip-calculator",
    "/40k-after-tax-uk",
    "/salary-sacrifice-calculator",
    "/student-loan-repayment-calculator",
    "/pay-rise-calculator",
    "/adjusted-net-income-calculator",
  ],
  "/holiday-pay-calculator": [
    "/annual-leave-calculator",
    "/pro-rata-holiday-calculator",
    "/overtime-calculator",
    "/ssp-calculator",
    "/term-time-pay-calculator",
  ],
  "/40k-after-tax-uk": [
    "/take-home-pay-calculator",
    "/payslip-calculator",
    "/marriage-allowance-calculator",
    "/hmrc-tax-code-checker",
    "/hourly-rate-converter",
    "/reverse-salary-calculator",
    "/monthly-salary-calculator",
    "/income-tax-bands",
  ],
  "/take-home-pay-calculator": [
    "/40k-after-tax-uk",
    "/payslip-calculator",
    "/monthly-salary-calculator",
    "/reverse-salary-calculator",
    "/pay-rise-calculator",
    "/income-tax-bands",
    "/minimum-wage-calculator",
  ],
  "/pay-rise-calculator": [
    "/uk-inflation-calculator",
    "/40k-after-tax-uk",
    "/payslip-calculator",
    "/salary-sacrifice-calculator",
    "/overtime-calculator",
    "/reverse-salary-calculator",
    "/salary-comparison-calculator",
    "/bonus-tax-calculator",
  ],
  "/payslip-calculator": [
    "/take-home-pay-calculator",
    "/payslip-generator",
    "/40k-after-tax-uk",
    "/hmrc-tax-code-checker",
    "/marriage-allowance-calculator",
    "/reverse-salary-calculator",
    "/second-job-tax-calculator",
    "/bonus-tax-calculator",
    "/income-tax-bands",
  ],
  "/reverse-salary-calculator": [
    "/payslip-calculator",
    "/pro-rata-salary-calculator",
    "/salary-sacrifice-calculator",
    "/hourly-rate-converter",
    "/40k-after-tax-uk",
    "/salary-comparison-calculator",
    "/salary-calculator-scotland",
  ],
  "/salary-calculator-scotland": [
    "/monthly-salary-calculator",
    "/payslip-calculator",
    "/student-loan-repayment-calculator",
    "/salary-sacrifice-calculator",
    "/salary-comparison-calculator",
    "/income-tax-bands",
  ],
  "/monthly-salary-calculator": [
    "/take-home-pay-calculator",
    "/payslip-calculator",
    "/salary-calculator-scotland",
    "/reverse-salary-calculator",
    "/40k-after-tax-uk",
    "/hourly-rate-converter",
  ],
  "/payslip-generator": [
    "/payslip-calculator",
    "/employer-cost-calculator",
    "/employer-national-insurance-calculator",
    "/40k-after-tax-uk",
    "/free-invoice-generator-uk",
    "/payroll-cut-off-date-calculator",
  ],
  "/salary-sacrifice-calculator": [
    "/salary-sacrifice-car-calculator",
    "/pension-drawdown-calculator",
    "/payslip-calculator",
    "/40k-after-tax-uk",
    "/pay-rise-calculator",
    "/salary-comparison-calculator",
    "/bonus-tax-calculator",
    "/p11d-calculator",
    "/income-tax-bands",
  ],
  "/student-loan-repayment-calculator": [
    "/40k-after-tax-uk",
    "/teaching-pay-calculator",
    "/payslip-calculator",
    "/salary-sacrifice-calculator",
    "/salary-comparison-calculator",
    "/self-employed-tax-calculator",
  ],
  "/umbrella-company-calculator": [
    "/ir35-calculator",
    "/employer-cost-calculator",
    "/day-rate-calculator",
    "/hourly-rate-converter",
    "/dividend-tax-calculator",
    "/cis-deduction-calculator",
  ],
  "/capital-gains-tax-calculator": [
    "/stamp-duty-calculator",
    "/vat-calculator",
    "/annuity-calculator",
    "/pension-drawdown-calculator",
    "/hmrc-tax-code-checker",
  ],
  "/stamp-duty-calculator": [
    "/capital-gains-tax-calculator",
    "/take-home-pay-calculator",
    "/annuity-calculator",
    "/pension-drawdown-calculator",
  ],
  "/hmrc-tax-code-checker": [
    "/payslip-calculator",
    "/40k-after-tax-uk",
    "/pay-rise-calculator",
    "/marriage-allowance-calculator",
    "/second-job-tax-calculator",
    "/p11d-calculator",
  ],
  "/annual-leave-calculator": [
    "/pro-rata-holiday-calculator",
    "/holiday-pay-calculator",
    "/nhs-annual-leave-calculator",
    "/ssp-calculator",
    "/term-time-pay-calculator",
  ],
  "/pro-rata-holiday-calculator": [
    "/annual-leave-calculator",
    "/holiday-pay-calculator",
    "/pro-rata-salary-calculator",
    "/term-time-pay-calculator",
  ],
  "/term-time-pay-calculator": [
    "/teaching-pay-calculator",
    "/pro-rata-salary-calculator",
    "/pro-rata-holiday-calculator",
    "/annual-leave-calculator",
  ],
  "/overtime-calculator": [
    "/hourly-rate-converter",
    "/holiday-pay-calculator",
    "/pay-rise-calculator",
    "/pro-rata-salary-calculator",
  ],
  "/hourly-rate-converter": [
    "/overtime-calculator",
    "/pro-rata-salary-calculator",
    "/40k-after-tax-uk",
    "/day-rate-calculator",
    "/minimum-wage-calculator",
  ],
  "/ir35-calculator": [
    "/umbrella-company-calculator",
    "/vat-calculator",
    "/day-rate-calculator",
    "/employer-cost-calculator",
    "/side-hustle-tax-calculator-uk",
    "/dividend-tax-calculator",
    "/cis-deduction-calculator",
    "/self-employed-tax-calculator",
  ],
  "/cis-deduction-calculator": [
    "/ir35-calculator",
    "/umbrella-company-calculator",
    "/free-invoice-generator-uk",
    "/employer-cost-calculator",
    "/vat-calculator",
    "/day-rate-calculator",
  ],
  "/vat-calculator": [
    "/capital-gains-tax-calculator",
    "/ir35-calculator",
    "/umbrella-company-calculator",
    "/employer-cost-calculator",
    "/free-invoice-generator-uk",
  ],
  "/annuity-calculator": [
    "/annuity-rate-table",
    "/fixed-term-annuity-comparison",
    "/fixed-term-annuity-calculator",
    "/annuity-quote-calculator",
    "/immediate-needs-annuity-calculator",
    "/pension-drawdown-calculator",
    "/salary-sacrifice-calculator",
    "/capital-gains-tax-calculator",
  ],
  "/childcare-calculator": [
    "/cms-calculator",
    "/council-energy-support-finder",
    "/maternity-pay-calculator",
    "/paternity-pay-calculator",
    "/term-time-pay-calculator",
    "/child-benefit-calculator",
  ],
  "/council-energy-support-finder": [
    "/childcare-calculator",
    "/cms-calculator",
    "/marriage-allowance-calculator",
    "/40k-after-tax-uk",
    "/child-benefit-calculator",
  ],
  "/p11d-calculator": [
    "/salary-sacrifice-car-calculator",
    "/employer-cost-calculator",
    "/employer-national-insurance-calculator",
    "/salary-sacrifice-calculator",
    "/hmrc-tax-code-checker",
    "/income-tax-bands",
    "/small-employers-relief-calculator",
  ],
  "/minimum-wage-calculator": [
    "/hourly-rate-converter",
    "/pro-rata-salary-calculator",
    "/salary-sacrifice-calculator",
    "/employer-cost-calculator",
    "/payslip-calculator",
  ],
  "/child-benefit-calculator": [
    "/adjusted-net-income-calculator",
    "/childcare-calculator",
    "/cms-calculator",
    "/council-energy-support-finder",
    "/maternity-pay-calculator",
  ],
  "/self-employed-tax-calculator": [
    "/side-hustle-tax-calculator-uk",
    "/free-invoice-generator-uk",
    "/ir35-calculator",
    "/day-rate-calculator",
    "/income-tax-bands",
    "/student-loan-repayment-calculator",
  ],
  "/income-tax-bands": [
    "/payslip-calculator",
    "/40k-after-tax-uk",
    "/adjusted-net-income-calculator",
    "/salary-calculator-scotland",
    "/self-employed-tax-calculator",
    "/salary-sacrifice-calculator",
  ],
  "/small-employers-relief-calculator": [
    "/maternity-pay-calculator",
    "/paternity-pay-calculator",
    "/employer-national-insurance-calculator",
    "/employer-cost-calculator",
    "/neonatal-care-pay-calculator",
    "/shared-parental-leave-calculator",
  ],
  "/adjusted-net-income-calculator": [
    "/tapered-annual-allowance-calculator",
    "/childcare-calculator",
    "/salary-sacrifice-calculator",
    "/40k-after-tax-uk",
    "/pension-drawdown-calculator",
    "/child-benefit-calculator",
    "/income-tax-bands",
  ],
  "/tapered-annual-allowance-calculator": [
    "/adjusted-net-income-calculator",
    "/pension-drawdown-calculator",
    "/salary-sacrifice-calculator",
    "/annuity-calculator",
  ],
  "/pension-drawdown-calculator": [
    "/annuity-quote-calculator",
    "/annuity-calculator",
    "/salary-sacrifice-calculator",
    "/capital-gains-tax-calculator",
  ],
  "/annuity-quote-calculator": [
    "/pension-drawdown-calculator",
    "/annuity-calculator",
    "/immediate-needs-annuity-calculator",
    "/salary-sacrifice-calculator",
  ],
  "/immediate-needs-annuity-calculator": [
    "/annuity-calculator",
    "/annuity-quote-calculator",
    "/pension-drawdown-calculator",
  ],
  "/fixed-term-annuity-calculator": [
    "/fixed-term-annuity-comparison",
    "/annuity-rate-table",
    "/annuity-calculator",
    "/annuity-quote-calculator",
    "/immediate-needs-annuity-calculator",
    "/pension-drawdown-calculator",
  ],
  "/fixed-term-annuity-comparison": [
    "/fixed-term-annuity-calculator",
    "/annuity-rate-table",
    "/annuity-calculator",
    "/annuity-quote-calculator",
    "/pension-drawdown-calculator",
  ],
  "/annuity-rate-table": [
    "/annuity-calculator",
    "/annuity-quote-calculator",
    "/fixed-term-annuity-comparison",
    "/fixed-term-annuity-calculator",
    "/pension-drawdown-calculator",
  ],
  "/cms-calculator": [
    "/childcare-calculator",
    "/council-energy-support-finder",
    "/maternity-pay-calculator",
    "/paternity-pay-calculator",
    "/40k-after-tax-uk",
    "/child-benefit-calculator",
  ],
  "/stone-to-kg-converter": [
    "/kg-to-stone-converter",
    "/cm-to-inches-converter",
    "/miles-to-km-converter",
    "/litres-to-gallons-converter",
  ],
  "/kg-to-stone-converter": [
    "/stone-to-kg-converter",
    "/cm-to-inches-converter",
    "/miles-to-km-converter",
    "/litres-to-gallons-converter",
  ],
  "/miles-to-km-converter": [
    "/miles-per-gallon-calculator",
    "/litres-to-gallons-converter",
    "/cm-to-inches-converter",
    "/kg-to-stone-converter",
    "/stone-to-kg-converter",
  ],
  "/cm-to-inches-converter": [
    "/kg-to-stone-converter",
    "/stone-to-kg-converter",
    "/miles-to-km-converter",
    "/litres-to-gallons-converter",
  ],
  "/litres-to-gallons-converter": [
    "/miles-per-gallon-calculator",
    "/miles-to-km-converter",
    "/cm-to-inches-converter",
    "/stone-to-kg-converter",
    "/kg-to-stone-converter",
  ],
  "/us/texas-paycheck-calculator": [
    "/us/ohio-paycheck-calculator",
    "/us/colorado-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
  ],
  "/us/ohio-paycheck-calculator": [
    "/us/texas-paycheck-calculator",
    "/us/colorado-paycheck-calculator",
    "/40k-after-tax-uk",
    "/salary-calculator-switzerland",
  ],
  "/us/colorado-paycheck-calculator": [
    "/us/texas-paycheck-calculator",
    "/us/ohio-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
  ],
  "/us/arizona-paycheck-calculator": [
    "/us/colorado-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
    "/salary-calculator-switzerland",
  ],
  "/us/florida-paycheck-calculator": [
    "/us/texas-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
    "/salary-calculator-switzerland",
  ],
  "/us/illinois-paycheck-calculator": [
    "/us/ohio-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
    "/salary-calculator-switzerland",
  ],
  "/us/north-carolina-paycheck-calculator": [
    "/us/florida-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
    "/salary-calculator-switzerland",
  ],
  "/us/pennsylvania-paycheck-calculator": [
    "/us/new-jersey-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
    "/salary-calculator-switzerland",
  ],
  "/us/new-jersey-paycheck-calculator": [
    "/us/pennsylvania-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
    "/salary-calculator-switzerland",
  ],
  "/us/oregon-paycheck-calculator": [
    "/us/colorado-paycheck-calculator",
    "/40k-after-tax-uk",
    "/au/tax-rate-calculator",
    "/salary-calculator-switzerland",
  ],
  "/au/tax-rate-calculator": [
    "/40k-after-tax-uk",
    "/us/texas-paycheck-calculator",
    "/us/ohio-paycheck-calculator",
    "/salary-calculator-switzerland",
  ],
  "/salary-calculator-switzerland": [
    "/us/texas-paycheck-calculator",
    "/us/ohio-paycheck-calculator",
    "/au/tax-rate-calculator",
    "/40k-after-tax-uk",
  ],
  "/day-rate-calculator": [
    "/ir35-calculator",
    "/umbrella-company-calculator",
    "/hourly-rate-converter",
    "/employer-cost-calculator",
    "/free-invoice-generator-uk",
    "/side-hustle-tax-calculator-uk",
    "/self-employed-tax-calculator",
  ],
  "/free-invoice-generator-uk": [
    "/payslip-generator",
    "/vat-calculator",
    "/day-rate-calculator",
    "/umbrella-company-calculator",
    "/side-hustle-tax-calculator-uk",
    "/cis-deduction-calculator",
    "/self-employed-tax-calculator",
  ],
  "/marriage-allowance-calculator": [
    "/hmrc-tax-code-checker",
    "/payslip-calculator",
    "/40k-after-tax-uk",
    "/salary-sacrifice-calculator",
  ],
  "/side-hustle-tax-calculator-uk": [
    "/day-rate-calculator",
    "/free-invoice-generator-uk",
    "/ir35-calculator",
    "/hmrc-tax-code-checker",
    "/second-job-tax-calculator",
    "/self-employed-tax-calculator",
  ],
  "/second-job-tax-calculator": [
    "/side-hustle-tax-calculator-uk",
    "/hmrc-tax-code-checker",
    "/payslip-calculator",
    "/student-loan-repayment-calculator",
    "/salary-sacrifice-calculator",
    "/reverse-salary-calculator",
    "/salary-comparison-calculator",
    "/dividend-tax-calculator",
  ],
  "/salary-comparison-calculator": [
    "/second-job-tax-calculator",
    "/pay-rise-calculator",
    "/reverse-salary-calculator",
    "/payslip-calculator",
    "/salary-sacrifice-calculator",
    "/student-loan-repayment-calculator",
  ],
  "/dividend-tax-calculator": [
    "/director-salary-calculator",
    "/corporation-tax-calculator",
    "/salary-sacrifice-calculator",
    "/ir35-calculator",
    "/umbrella-company-calculator",
    "/hmrc-tax-code-checker",
    "/student-loan-repayment-calculator",
  ],
  "/director-salary-calculator": [
    "/dividend-tax-calculator",
    "/corporation-tax-calculator",
    "/salary-sacrifice-calculator",
    "/student-loan-repayment-calculator",
    "/employer-national-insurance-calculator",
  ],
  "/corporation-tax-calculator": [
    "/director-salary-calculator",
    "/dividend-tax-calculator",
    "/ir35-calculator",
    "/employer-cost-calculator",
    "/salary-sacrifice-calculator",
  ],
};

const KEYWORDS_BY_HREF: Record<string, string> = {
  "/ssp-calculator": "statutory sick pay sick leave sick note fit note",
  "/notice-period-calculator": "notice resignation dismissal redundancy notice",
  "/pro-rata-salary-calculator": "part time pro rata salary fte",
  "/employer-national-insurance-calculator": "employer ni national insurance contributions secondary",
  "/employer-cost-calculator": "cost of employing staff employer cost total employment cost",
  "/nhs-maternity-pay-calculator": "nhs maternity occupational pay omp agenda for change",
  "/nhs-pay-calculator": "nhs pay bands agenda for change salary spine point",
  "/nhs-band-2-pay": "band 2 nhs pay band 2 salary band 2 take home pay healthcare assistant porter receptionist agenda for change",
  "/nhs-band-3-pay": "band 3 nhs pay band 3 salary band 3 take home pay senior healthcare assistant clinical support worker agenda for change",
  "/nhs-band-4-pay": "band 4 nhs pay band 4 salary band 4 take home pay nursing associate pharmacy technician associate practitioner agenda for change",
  "/nhs-band-5-pay": "band 5 nhs pay band 5 salary nurse pay newly qualified nurse agenda for change",
  "/nhs-band-6-pay": "band 6 nhs pay band 6 salary senior nurse health visitor agenda for change",
  "/nhs-band-7-pay": "band 7 nhs pay band 7 salary ward manager advanced practitioner agenda for change",
  "/nhs-band-8a-pay": "band 8a nhs pay band 8a salary matron consultant nurse agenda for change band 8b 8c 8d band 9",
  "/nhs-annual-leave-calculator": "nhs annual leave holiday entitlement agenda for change hours days pro rata",
  "/teaching-pay-calculator": "teacher pay teaching salary take home stpcd pay point tlr sen teachers pension",
  "/paternity-pay-calculator": "statutory paternity pay spp partner leave",
  "/maternity-pay-calculator": "statutory maternity pay smp maternity leave",
  "/shared-parental-leave-calculator": "shared parental leave shpp shared parental pay spl blocks partner curtail maternity split leave",
  "/neonatal-care-pay-calculator": "statutory neonatal care pay sncp neonatal care leave nicu baby hospital neonatal pay",
  "/redundancy-pay-calculator": "statutory redundancy pay severance laid off",
  "/pilon-calculator": "pilon penp pay in lieu of notice post employment notice pay termination payment 30000 exemption settlement agreement leaving job notice pay tax",
  "/bonus-tax-calculator": "bonus tax how much tax on bonus bonus taxed 40 percent bonus payslip bonus salary sacrifice pension bonus student loan bonus",
  "/holiday-pay-calculator": "holiday pay rolled up accrued leave pay",
  "/40k-after-tax-uk": "take home pay after tax net salary 40k after tax",
  "/take-home-pay-calculator": "take home pay calculator take home salary calculator net pay salary after tax how much tax do i pay uk salary calculator",
  "/pay-rise-calculator": "pay rise salary increase raise promotion new salary after tax",
  "/payslip-calculator": "payslip calculator pay slip deductions check",
  "/reverse-salary-calculator": "required salary calculator reverse salary calculator net to gross salary needed take home target lifestyle budget",
  "/salary-calculator-scotland": "salary calculator scotland scottish take home pay scottish income tax bands scotland after tax scottish tax calculator s1257l plan 4",
  "/monthly-salary-calculator": "monthly salary calculator monthly take home pay salary per month net monthly pay monthly wage after tax salary a month",
  "/payslip-generator": "payslip generator make create payslip pdf",
  "/salary-sacrifice-calculator": "salary sacrifice pension sacrifice exchange",
  "/salary-sacrifice-car-calculator": "salary sacrifice car scheme ev company car bik benefit in kind lease",
  "/miles-per-gallon-calculator": "mpg miles per gallon fuel economy cost per mile litres per 100km",
  "/uk-inflation-calculator": "uk inflation calculator cpi worth today pay rise keep up with inflation",
  "/area-calculator": "area calculator square metres square feet room area flooring m2 ft2 acre hectare",
  "/convert-time-difference": "convert time difference time zone converter london new york shift hours duration",
  "/settlement-agreement-calculator": "settlement agreement calculator termination payment 30000 exemption penp redundancy notice holiday tax",
  "/gift-aid-calculator": "gift aid calculator charity donation 25p higher rate relief gasds payroll giving",
  "/attachment-of-earnings-calculator": "attachment of earnings calculator council tax deduction court order dea protected earnings",
  "/salary-after-tax-30000": "salary after tax 30000 30k after tax take home pay 30000 monthly",
  "/auto-enrolment-calculator": "auto enrolment calculator workplace pension minimum contributions qualifying earnings employer employee",
  "/52-week-holiday-pay-calculator": "52 week holiday pay calculator reference period average weekly pay nil pay weeks 104 weeks irregular hours part year 12.07 rolled up excel",
  "/salary-overpayment-repayment-calculator": "salary overpayment repayment calculator overpaid wages gross or net repay overpayment nhs overpayment repayment plan letter deduct final pay",
  "/paid-twice-in-one-month-tax-calculator": "paid twice in one month tax calculator double pay tax spike refund next payslip universal credit two paydays emergency code",
  "/week-53-payroll-calculator": "week 53 payroll calculator week 54 week 56 extra payday 2026 2027 monday payday tax still to pay cwg2",
  "/council-tax-calculator": "council tax calculator council tax bands band d single person discount council tax bill monthly second home premium challenge band",
  "/personal-contract-purchase-calculator": "personal contract purchase calculator pcp calculator pcp car finance balloon payment gmfv hp vs pcp excess mileage voluntary termination",
  "/student-loan-repayment-calculator": "student loan repayment plan 1 plan 2 plan 5 postgraduate",
  "/umbrella-company-calculator": "umbrella company take home contractor",
  "/capital-gains-tax-calculator": "capital gains tax cgt shares property",
  "/stamp-duty-calculator": "stamp duty calculator sdlt stamp duty land tax first time buyer stamp duty second home surcharge house purchase tax",
  "/hmrc-tax-code-checker": "tax code checker 1257l hmrc code meaning",
  "/annual-leave-calculator": "annual leave holiday entitlement days hours",
  "/pro-rata-holiday-calculator": "pro rata holiday entitlement part time leave",
  "/term-time-pay-calculator": "term time only pay school staff tto",
  "/overtime-calculator": "overtime pay rate extra hours",
  "/hourly-rate-converter": "hourly rate to salary salary to hourly wage",
  "/day-rate-calculator": "day rate contractor daily rate salary equivalent freelance interim",
  "/free-invoice-generator-uk": "invoice generator free uk invoice maker vat cis sole trader freelancer pdf bill",
  "/marriage-allowance-calculator": "marriage allowance married couples tax allowance transfer 1260 save 252",
  "/side-hustle-tax-calculator-uk": "side hustle tax calculator second income trading allowance self employed extra income etsy vinted freelance self assessment",
  "/second-job-tax-calculator": "second job tax calculator two jobs tax calculator two job salary calculator second job tax br code d0 national insurance per job two incomes take home",
  "/salary-comparison-calculator": "salary comparison calculator compare two salaries salary comparison compare salaries after tax job offer comparison take home difference keep percentage marginal tax rate 60% tax trap total reward employer pension part time hourly",
  "/dividend-tax-calculator": "dividend tax calculator uk dividend tax calculator tax on dividends dividend allowance 500 salary vs dividends director salary dividend optimiser best salary dividend mix limited company take home self assessment set aside",
  "/director-salary-calculator": "director salary calculator director salary and dividend calculator optimal director salary limited company salary dividend calculator best salary dividend mix how much salary should i pay myself as a director director take home pay corporation tax employment allowance state pension qualifying year",
  "/corporation-tax-calculator": "corporation tax calculator uk corporation tax calculator limited company tax calculator ltd company tax marginal relief small profits rate 19% 25% associated companies taxable profit builder ct600 deadline pay corporation tax",
  "/ir35-calculator": "ir35 off payroll contractor status",
  "/cis-deduction-calculator": "cis deduction construction industry scheme cis tax subcontractor contractor 20% 30% gross payment status",
  "/vat-calculator": "vat value added tax add remove 20%",
  "/annuity-calculator": "annuity pension income retirement",
  "/adjusted-net-income-calculator": "adjusted net income ani 100k tax trap child benefit charge personal allowance grossed up pension gift aid",
  "/tapered-annual-allowance-calculator": "tapered annual allowance pension taper threshold income adjusted income carry forward mpaa high earner pension tax",
  "/childcare-calculator": "childcare tax free childcare hours funding",
  "/council-energy-support-finder": "council energy support finder crisis payment crisis and resilience fund household energy payment 100 energy payment council tax band discretionary fund local council help cost of living",
  "/child-benefit-calculator": "child benefit calculator high income child benefit charge hicbc 60000 adjusted net income opt out national insurance credits",
  "/p11d-calculator": "p11d calculator benefit in kind bik company car tax class 1a p11d(b) taxable benefits payrolling benefits",
  "/minimum-wage-calculator": "minimum wage calculator uk national living wage underpaid check employer arrears accommodation offset salary sacrifice",
  "/self-employed-tax-calculator": "self employed tax calculator sole trader class 4 class 2 payments on account trading allowance self assessment scotland",
  "/income-tax-bands": "income tax bands uk which tax band am i in 60% tax trap personal allowance taper scotland bands higher rate",
  "/small-employers-relief-calculator": "small employers relief calculator 45000 test 109% reclaim statutory maternity pay smp claim back eps advance funding",
  "/pension-drawdown-calculator": "pension drawdown flexi access income",
  "/annuity-quote-calculator": "annuity quote calculator annuity rates calculator joint annuity calculator joint life annuity calculator annuity quotes best annuity rates uk pension annuity quote",
  "/fixed-term-annuity-calculator": "fixed term annuity calculator fixed term annuity comparison short term annuity rates fixed term annuity calculator uk maturity value guaranteed income term annuity bridge annuity",
  "/fixed-term-annuity-comparison": "fixed term annuity comparison compare fixed term annuities fixed term annuity rates short term annuity comparison maturity value comparison",
  "/annuity-rate-table": "annuity rate table annuity rates table best annuity rates uk annuity rates by age pension annuity rates december 2026",
  "/immediate-needs-annuity-calculator": "immediate needs annuity calculator care fees annuity immediate care plan care annuity calculator how much does a care annuity cost paying for care home fees long term care annuity",
  "/payroll-cut-off-date-calculator": "payroll cut off date calculator payroll cutoff date cut off date calculator payroll deadline timesheet deadline pay run dates bacs submission date",
  "/cms-calculator": "child maintenance service cms child support",
  "/stone-to-kg-converter": "stone to kg kilograms weight",
  "/kg-to-stone-converter": "kg to stone kilograms weight",
  "/miles-to-km-converter": "miles to km kilometres distance",
  "/cm-to-inches-converter": "cm to inches centimetres height",
  "/litres-to-gallons-converter": "litres to gallons fuel mpg",
  "/us/texas-paycheck-calculator": "texas paycheck take home salary us",
  "/us/ohio-paycheck-calculator": "ohio paycheck take home salary us",
  "/us/colorado-paycheck-calculator": "colorado paycheck take home salary denver famli us",
  "/us/arizona-paycheck-calculator": "arizona paycheck take home salary phoenix us",
  "/us/florida-paycheck-calculator": "florida paycheck take home salary no state tax us",
  "/us/illinois-paycheck-calculator": "illinois paycheck take home salary chicago us",
  "/us/north-carolina-paycheck-calculator": "north carolina nc paycheck take home salary us",
  "/us/pennsylvania-paycheck-calculator": "pennsylvania pa paycheck take home salary philadelphia eit us",
  "/us/new-jersey-paycheck-calculator": "new jersey nj paycheck take home salary us",
  "/us/oregon-paycheck-calculator": "oregon paycheck take home salary portland paid leave us",
  "/au/tax-rate-calculator": "australia tax rate ato take home",
  "/salary-calculator-switzerland":
    "switzerland salary net gross tax canton zurich zug",
};

/**
 * Homepage/directory card copy per tool (owner order 29 Nov 2026:
 * the registry is the single source of truth — a tool added to
 * AppConfig.nav, with its category in CATEGORY_BY_HREF above,
 * appears in the homepage directory, the footer categories, the
 * sidebar and the search automatically; this record only carries
 * the longer card wording. Entries for the tools that were on the
 * homepage before the registry migration keep their exact
 * original strings; the seven tools added on 29 Nov 2026 use
 * their page metadata descriptions. A tool with no entry here
 * still appears everywhere, with the nav label as its card title
 * and a generic link line — add its copy here when it is written.
 */
export interface ToolCardCopy {
  title: string;
  description: string;
  audience: string;
  linkText: string;
}

export const CARD_COPY_BY_HREF: Record<string, ToolCardCopy> = {
  "/ssp-calculator": {
    title: "SSP Calculator",
    description: "Work out Statutory Sick Pay under the April 2026 rules — the lower of £123.25 a week or 80% of average weekly earnings.",
    audience: "Payable from the first full day of sickness.",
    linkText: "Open the SSP calculator →",
  },
  "/notice-period-calculator": {
    title: "Notice Period Calculator",
    description: "Work out the statutory minimum notice for employers and employees under the Employment Rights Act 1996, and compare it with the contract period.",
    audience: "Finds the earliest last working day.",
    linkText: "Open the notice period calculator →",
  },
  "/pro-rata-salary-calculator": {
    title: "Pro Rata Salary Calculator",
    description: "Work out part-time pay from the full-time salary, by hours or days per week: pro-rata annual, monthly and weekly pay, and the FTE fraction.",
    audience: "Also works out pro-rata holiday entitlement in days.",
    linkText: "Open the pro-rata calculator →",
  },
  "/employer-national-insurance-calculator": {
    title: "Employer National Insurance Calculator",
    description: "Work out employer Class 1 NICs on a salary — 15% on earnings above the £5,000 Secondary Threshold (2026/27 rates), with the Employment Allowance.",
    audience: "Also shows the total cost of employing someone.",
    linkText: "Open the employer NI calculator →",
  },
  "/employer-cost-calculator": {
    title: "Employer Cost Calculator",
    description: "What a salary really costs the employer: gross pay plus employer National Insurance at 15% above the £5,000 Secondary Threshold and workplace pension on qualifying earnings.",
    audience: "The total cost of employing, per year and per month.",
    linkText: "Open the employer cost calculator →",
  },
  "/p11d-calculator": {
    title: "P11D Calculator",
    description: "Work out the taxable value of company cars, vans, medical insurance and other benefits in kind, the tax the employee pays, and the employer's total Class 1A National Insurance at the 2026/27 rate of 15%.",
    audience: "Adds up every benefit for the P11D(b) total, not just one at a time.",
    linkText: "Open the P11D calculator →",
  },
  "/small-employers-relief-calculator": {
    title: "Small Employers' Relief Calculator",
    description: "Run the £45,000 National Insurance test and see what you reclaim on maternity, paternity, adoption, shared parental, bereavement and neonatal pay — 109% if you qualify, 92% if not, in pounds, with the advance funding route explained.",
    audience: "Covers maternity, paternity, adoption, shared parental, bereavement and neonatal pay.",
    linkText: "Open the small employers' relief calculator →",
  },
  "/nhs-maternity-pay-calculator": {
    title: "NHS Maternity Pay Calculator",
    description: "Maternity pay under Agenda for Change — 8 weeks at full pay, 18 weeks at half pay plus SMP, 13 weeks at SMP — or Statutory Maternity Pay only.",
    audience: "Worked out stage by stage from your salary.",
    linkText: "Open the maternity pay calculator →",
  },
  "/nhs-pay-calculator": {
    title: "NHS Pay Calculator",
    description: "NHS pay on the 2026/27 Agenda for Change scales for England: pick your band and pay step for annual, monthly, weekly and hourly pay.",
    audience: "Plus an estimated take-home after NHS pension, tax and NI.",
    linkText: "Open the NHS pay calculator →",
  },
  "/nhs-band-2-pay": {
    title: "NHS Band 2 Pay",
    description: "Band 2 pay in 2026/27: a single rate of £25,272 a year (£12.92 an hour), with the estimated take-home pay and the London figures.",
    audience: "For healthcare assistants, porters, receptionists and support staff.",
    linkText: "Open the Band 2 pay guide →",
  },
  "/nhs-band-3-pay": {
    title: "NHS Band 3 Pay",
    description: "Band 3 pay in 2026/27: £25,760 at entry rising to £27,476 at the top step after two years, with estimated take-home pay at both steps.",
    audience: "For senior healthcare assistants, clinical support workers and admin officers.",
    linkText: "Open the Band 3 pay guide →",
  },
  "/nhs-band-4-pay": {
    title: "NHS Band 4 Pay",
    description: "Band 4 pay in 2026/27: £28,392 at entry rising to £31,157 at the top step — and why the pension rate jumps from 6.5% to 8.3% on the way.",
    audience: "For nursing associates, pharmacy technicians and associate practitioners.",
    linkText: "Open the Band 4 pay guide →",
  },
  "/nhs-band-5-pay": {
    title: "NHS Band 5 Pay",
    description: "Band 5 pay in 2026/27: £32,073 at entry, £34,592 intermediate and £39,043 at the top step — with estimated take-home pay at every step.",
    audience: "For newly qualified nurses, midwives, paramedics and AHPs.",
    linkText: "Open the Band 5 pay guide →",
  },
  "/nhs-band-6-pay": {
    title: "NHS Band 6 Pay",
    description: "Band 6 pay in 2026/27: £39,959 at entry rising to £48,117 at the top step, with the take-home estimate at every step.",
    audience: "For senior nurses, health visitors and specialist practitioners.",
    linkText: "Open the Band 6 pay guide →",
  },
  "/nhs-band-7-pay": {
    title: "NHS Band 7 Pay",
    description: "Band 7 pay in 2026/27: £49,387 at entry rising to £56,515 at the top step — and what the 40% tax band does to each step up.",
    audience: "For advanced practitioners, ward managers and principal AHPs.",
    linkText: "Open the Band 7 pay guide →",
  },
  "/nhs-band-8a-pay": {
    title: "NHS Band 8a Pay",
    description: "Band 8a pay in 2026/27: £57,528 at entry rising to £64,750 at the top step, plus the full Band 8b to Band 9 scales on the same page.",
    audience: "For matrons, consultant nurses and service managers.",
    linkText: "Open the Band 8a pay guide →",
  },
  "/teaching-pay-calculator": {
    title: "Teaching Pay Calculator",
    description: "Teacher take-home pay on the STPCD scales for England: every pay point in all four regions for 2025/26 and 2026/27, with TLR and SEN allowances, Teachers' Pension tiers, your own tax code and student loans.",
    audience: "M1 starts at £34,069, worth £2,169.37 a month after deductions.",
    linkText: "Open the teaching pay calculator →",
  },
  "/paternity-pay-calculator": {
    title: "Paternity Pay Calculator",
    description: "Statutory Paternity Pay for one or two weeks of leave: the lower of £194.32 a week or 90% of average weekly earnings.",
    audience: "The two weeks can be taken together or separately.",
    linkText: "Open the paternity pay calculator →",
  },
  "/maternity-pay-calculator": {
    title: "Maternity Pay Calculator",
    description: "Statutory Maternity Pay from your salary and due date: 6 weeks at 90% of average weekly earnings, then 33 weeks at £194.32 — £10,151.02 in total on a £36,000 salary.",
    audience: "With eligibility checks, your key dates and a month-by-month breakdown.",
    linkText: "Open the maternity pay calculator →",
  },
  "/shared-parental-leave-calculator": {
    title: "Shared Parental Leave Calculator",
    description: "Plan shared parental leave from your due date: both parents' blocks with real dates, the 8-week notice deadline for each block, the first-birthday cut-off, and shared parental pay at £194.32 a week in 2026/27.",
    audience: "Shows the pool the mother creates (up to 50 weeks of leave, 37 of pay), what each parent gets, and whether sharing costs the household anything.",
    linkText: "Open the shared parental leave calculator →",
  },
  "/neonatal-care-pay-calculator": {
    title: "Neonatal Care Pay Calculator",
    description: "Statutory Neonatal Care Pay for babies born on or after 6 April 2025: one week of leave and pay for every full week in neonatal care, up to 12 weeks, at £194.32 a week or 90% of earnings if lower.",
    audience: "With the 26-week service and earnings tests, your 68-week deadline and what your employer can reclaim.",
    linkText: "Open the neonatal care pay calculator →",
  },
  "/redundancy-pay-calculator": {
    title: "Redundancy Pay Calculator",
    description: "Statutory redundancy pay worked out year by year from your dates of birth and employment: the £751 weekly pay cap, the age bands and your notice pay.",
    audience: "Also shows how your package sits against the £30,000 tax-free limit.",
    linkText: "Open the redundancy pay calculator →",
  },
  "/pilon-calculator": {
    title: "PILON & PENP Calculator",
    description: "Pay in lieu of notice and termination payments taxed the HMRC way: post-employment notice pay from the ((BP × D) ÷ P) − T formula, taxed as earnings, with what is left measured against the £30,000 exemption.",
    audience: "For anyone leaving a job with notice unworked — or settling a package.",
    linkText: "Open the PILON calculator →",
  },
  "/holiday-pay-calculator": {
    title: "Holiday Pay Calculator",
    description: "Holiday pay in pounds, not just days: a week's pay for regular staff, average pay over 52 weeks when pay varies, the 12.07% accrual for irregular-hours workers and rolled-up holiday pay.",
    audience: "Also works out the (A × B) − C payment owed when a job ends.",
    linkText: "Open the holiday pay calculator →",
  },
  "/40k-after-tax-uk": {
    title: "£40k After Tax UK",
    description: "Take-home pay on a £40,000 salary in 2026/27 — £32,319.60 a year after Income Tax and National Insurance.",
    audience: "The calculator works for any salary you enter.",
    linkText: "Open the take-home calculator →",
  },
  "/take-home-pay-calculator": {
    title: "Take-Home Pay Calculator",
    description: "Your take-home pay for 2026/27 with your own tax code, pension contribution and student loan plan — net pay per year, month and week, with every deduction shown.",
    audience: "On £40,000 you take home £32,319.60 a year before pension and loan deductions.",
    linkText: "Open the take-home pay calculator →",
  },
  "/payslip-generator": {
    title: "Payslip Generator",
    description: "Create a UK payslip from an employer name, an employee name, the gross pay and a tax code, with Income Tax and employee National Insurance worked out monthly or weekly.",
    audience: "Ready to print or save as a PDF.",
    linkText: "Open the payslip generator →",
  },
  "/free-invoice-generator-uk": {
    title: "Free Invoice Generator UK",
    description: "Build a UK invoice in your browser — your details, your client, lines with VAT at 20%, 5% or 0%, an optional discount and a CIS deduction taken from the labour only.",
    audience: "Print it or save it as a PDF. No sign-up, and your data never leaves your browser.",
    linkText: "Open the invoice generator →",
  },
  "/hmrc-tax-code-checker": {
    title: "Tax Code Checker",
    description: "Check what your tax code means — 1257L, BR, D0, 0T, a K code or an emergency W1/M1 ending: the tax-free allowance it gives you and what each part stands for.",
    audience: "Also shows how much more or less tax it takes than the standard 1257L on your salary.",
    linkText: "Open the tax code checker →",
  },
  "/marriage-allowance-calculator": {
    title: "Marriage Allowance Calculator",
    description: "Check whether transferring £1,260 of Personal Allowance to your spouse or civil partner saves you tax — the real couple figure, both sides of the transfer worked.",
    audience: "Includes backdating to 2022/23, worth up to £1,008 on top of this year's £252.",
    linkText: "Open the marriage allowance calculator →",
  },
  "/side-hustle-tax-calculator-uk": {
    title: "Side Hustle Tax Calculator UK",
    description: "Work out the extra tax on a second income for 2025/26 — your salary plus the side profit through the real bands, with the £1,000 trading allowance or your expenses, whichever saves more, and Class 4 NI where it applies.",
    audience: "Shows the amount to set aside and what you keep. For Etsy, Vinted, freelancing and evening work alongside a job.",
    linkText: "Open the side hustle tax calculator →",
  },
  "/self-employed-tax-calculator": {
    title: "Self Employed Tax Calculator",
    description: "Enter turnover and expenses to see your 2026/27 Income Tax, Class 4 National Insurance, Class 2 position and student loan — plus the true first-year total with payments on account, and Scottish rates if you pay tax in Scotland.",
    audience: "Scottish rates included if you pay tax in Scotland.",
    linkText: "Open the self employed tax calculator →",
  },
  "/second-job-tax-calculator": {
    title: "Second Job Tax Calculator",
    description: "Two PAYE jobs taxed the way HMRC does it for 2026/27 — Income Tax on the two salaries added together with one Personal Allowance, National Insurance worked out per job, and a payslip view showing what BR and D0 codes really deduct.",
    audience: "Leads with what you keep from the second job — per £100 and per month — plus any refund the payslips are heading for.",
    linkText: "Open the second job tax calculator →",
  },
  "/salary-comparison-calculator": {
    title: "Salary Comparison Calculator",
    description: "Compare two salaries after tax for 2026/27, side by side — take-home a year, a month, a week and an hour, how much of the rise you actually keep, and the marginal rate at the new salary.",
    audience: "Compares total reward too — employer pension included — and names the £100,000–£125,140 60% tax trap when a salary lands in it.",
    linkText: "Open the salary comparison calculator →",
  },
  "/dividend-tax-calculator": {
    title: "Dividend Tax Calculator",
    description: "Work out the tax on your dividends for 2026/27 the way HMRC stacks it — Personal Allowance first, the £500 dividend allowance inside the bands, then 10.75%, 35.75% and 39.35% slice by slice, with the full breakdown shown.",
    audience: "Includes the salary-and-dividend optimiser: give it the company profit and it finds the split that leaves the most in your pocket, Corporation Tax included.",
    linkText: "Open the dividend tax calculator →",
  },
  "/director-salary-calculator": {
    title: "Director Salary & Dividend Calculator",
    description: "Work out the best salary to take from your limited company: enter the profit and it searches every salary — employer NI, Corporation Tax with Marginal Relief, dividends and your personal tax — to find the split that keeps the most, for 2026/27 and 2025/26.",
    audience: "Covers two directors, the Employment Allowance, company pension contributions, student loans, other income and Scotland.",
    linkText: "Open the director salary calculator →",
  },
  "/corporation-tax-calculator": {
    title: "Corporation Tax Calculator",
    description: "Work out your company's Corporation Tax for 2026/27 — 19% up to £50,000, 25% from £250,000 and Marginal Relief in between with the (upper limit − profit) × 3/200 formula shown on your own numbers, limits divided by your associated companies.",
    audience: "Builds taxable profit from the accounts figure, then gives the bill, the effective rate, the profit after tax, your pay and CT600 filing deadlines and the monthly amount to set aside. It is also the limited company tax calculator — the same tax, one page.",
    linkText: "Open the corporation tax calculator →",
  },
  "/adjusted-net-income-calculator": {
    title: "Adjusted Net Income Calculator",
    description: "Work out your adjusted net income (ANI) — total taxable income less grossed-up pension contributions and Gift Aid — and what it does to your Child Benefit charge and Personal Allowance at the £100k tax trap.",
    audience: "Shows where you land against the £60,000, £80,000, £100,000 and £125,140 lines, and the extra pension contribution that brings you back under £100,000.",
    linkText: "Open the adjusted net income calculator →",
  },
  "/income-tax-bands": {
    title: "Income Tax Bands",
    description: "See exactly which UK income tax band you are in for 2026/27: enter your income and watch it split across the bands, with the full England and Scotland tables, the £100,000 Personal Allowance taper and the 60% tax trap on your own figures.",
    audience: "Shows the £100,000 Personal Allowance taper and the 60% tax trap on your own figures.",
    linkText: "Open the income tax bands calculator →",
  },
  "/tapered-annual-allowance-calculator": {
    title: "Tapered Annual Allowance Calculator",
    description: "Work out your threshold income and adjusted income from your pay and pension inputs — then your tapered annual allowance, carry forward from the last three years, and the personal contribution that switches the taper off.",
    audience: "For 2025/26 and 2026/27, with the £10,000 MPAA comparison if you have flexibly accessed a pension, and the tax charge on any excess.",
    linkText: "Open the tapered annual allowance calculator →",
  },
  "/annual-leave-calculator": {
    title: "Annual Leave Calculator",
    description: "Work out statutory holiday entitlement: 5.6 weeks a year in your own working days — 28 days on a five-day week, pro-rata part-time, part-year starters, and the 12.07% accrual for irregular-hours workers.",
    audience: "Less the leave already taken.",
    linkText: "Open the annual leave calculator →",
  },
  "/nhs-annual-leave-calculator": {
    title: "NHS Annual Leave Calculator",
    description: "NHS annual leave under Agenda for Change: 27, 29 or 33 days plus public holidays by length of service, in days and hours.",
    audience: "Pro-rata for part-time staff, starters and leavers, for all four nations.",
    linkText: "Open the NHS annual leave calculator →",
  },
  "/overtime-calculator": {
    title: "Overtime Calculator",
    description: "Work out overtime pay at the rate in your contract — flat, time and a quarter, time and a half or double time — from an hourly rate or a salary.",
    audience: "Includes a National Minimum Wage check on your average pay.",
    linkText: "Open the overtime calculator →",
  },
  "/minimum-wage-calculator": {
    title: "Minimum Wage Calculator",
    description: "Check hourly pay or a salary against the April 2026 minimum wage rates, including deductions, salary sacrifice and the accommodation offset — with the shortfall, arrears owed, and the employer's full top-up cost.",
    audience: "Shows the shortfall, any arrears owed, and the employer's full cost of putting it right.",
    linkText: "Open the minimum wage calculator →",
  },
  "/hourly-rate-converter": {
    title: "Hourly Rate Converter",
    description: "Convert an hourly rate to a salary — and a salary back to an hourly rate — at your actual hours and weeks.",
    audience: "Monthly and weekly figures shown alongside.",
    linkText: "Open the hourly rate converter →",
  },
  "/day-rate-calculator": {
    title: "Day Rate Calculator",
    description: "Turn a contractor day rate into a yearly, monthly and hourly figure — or a salary into the day rate it needs — on your own billable days.",
    audience: "With a take-home estimate on the 2026/27 tax rules, and the benefits uplift shown, not hidden.",
    linkText: "Open the day rate calculator →",
  },
  "/ir35-calculator": {
    title: "IR35 Calculator",
    description: "Check whether a contract is inside or outside IR35 from eight questions about control, substitution and the other status factors.",
    audience: "Then compare inside vs outside take-home pay on your day rate.",
    linkText: "Open the IR35 calculator →",
  },
  "/cis-deduction-calculator": {
    title: "CIS Deduction Calculator",
    description: "Work out a Construction Industry Scheme deduction: 20% of the labour element for a verified subcontractor, 30% if unverified, 0% with gross payment status — materials, plant hire and VAT are never deducted from.",
    audience: "With the CIS300 deadlines, the reclaim routes and the April 2026 changes.",
    linkText: "Open the CIS deduction calculator →",
  },
  "/salary-calculator-scotland": {
    title: "Salary Calculator Scotland",
    description: "Take-home pay on Scotland's six Income Tax bands for 2026/27 — starter 19%, intermediate 21%, higher 42% from £43,663 — with your tax shown band by band.",
    audience: "With the exact point where Scotland starts costing more than England: £33,494.",
    linkText: "Open the Scotland salary calculator →",
  },
  "/monthly-salary-calculator": {
    title: "Monthly Salary Calculator",
    description: "Enter your pay per month, per year or per week and see the monthly take-home pay for 2026/27 after Income Tax and National Insurance, broken down month by month.",
    audience: "Built on the same engine as the payslip calculator, so the two can never disagree.",
    linkText: "Open the monthly salary calculator →",
  },
  "/vat-calculator": {
    title: "VAT Calculator UK",
    description: "Add VAT to a net price or strip it out of a gross price at 20%, 5% or 0%.",
    audience: "The UK VAT rates, the manual formulas and the VAT fraction explained.",
    linkText: "Open the VAT calculator →",
  },
  "/annuity-calculator": {
    title: "Annuity Calculator UK",
    description: "Estimate the guaranteed income a pension pot buys at 55 to 75 — single or joint life, level or rising payments, guarantee periods.",
    audience: "The full annuity rate table is printed, not hidden.",
    linkText: "Open the annuity calculator →",
  },
  "/childcare-calculator": {
    title: "Childcare Calculator UK",
    description: "Work out your Tax-Free Childcare top-up per child — up to £2,000 a year, £4,000 if disabled — and what to pay in each month.",
    audience: "Also checks whether the £100,000 rule or the minimum-earnings check stops your claim.",
    linkText: "Open the childcare calculator →",
  },
  "/child-benefit-calculator": {
    title: "Child Benefit Calculator",
    description: "Work out how much Child Benefit your family gets per week, month and year, and the High Income Child Benefit Charge at incomes between £60,000 and £80,000 — with both partners' incomes, pension and Gift Aid deductions, and the claim or opt-out choice compared.",
    audience: "Compares claiming, stopping the payments and not claiming, National Insurance credits included.",
    linkText: "Open the child benefit calculator →",
  },
  "/council-energy-support-finder": {
    title: "Council Energy Support Finder",
    description: "Enter your postcode to find your council, check the £100 Household Energy Payment against the official rules, and get your council's Crisis Payment criteria, application link, phone number and deadlines.",
    audience: "With the apply link, phone number and deadlines for your own council.",
    linkText: "Open the energy support finder →",
  },
  "/pension-drawdown-calculator": {
    title: "Pension Drawdown Calculator UK",
    description: "See how long your pension pot lasts in drawdown, year by year, with 2026/27 tax, the 25% tax-free amount and the State Pension alongside.",
    audience: "Also finds the withdrawal that lasts to 95.",
    linkText: "Open the drawdown calculator →",
  },
  "/annuity-quote-calculator": {
    title: "Annuity Quote Calculator UK",
    description: "An instant annuity quote estimate for your own pot — single or joint life, level, 3% or RPI-linked, guarantee periods and a health uplift — priced from the dated Hargreaves Lansdown best-buy rates table, after tax.",
    audience: "No email, no callback: the full rates table is printed on the page.",
    linkText: "Open the annuity quote calculator →",
  },
  "/immediate-needs-annuity-calculator": {
    title: "Immediate Needs Annuity Calculator UK",
    description: "Estimate what a lump sum pays per month towards care fees for life — and the lump sum needed to cover a monthly shortfall — from published provider example prices at 75 to 90, level or rising 5% a year.",
    audience: "The example price table is printed in full, with the tax-free-to-a-registered-provider rule explained.",
    linkText: "Open the immediate needs annuity calculator →",
  },
  "/fixed-term-annuity-calculator": {
    title: "Fixed Term Annuity Calculator UK",
    description: "Estimate guaranteed income for 3 to 25 years plus a guaranteed maturity value — modelled transparently, compared with a lifetime annuity on December 2026 rates.",
    audience: "No invented rate table: the assumption is printed and you can change it.",
    linkText: "Open the fixed term annuity calculator →",
  },
  "/fixed-term-annuity-comparison": {
    title: "Fixed Term Annuity Comparison UK",
    description: "Guaranteed income and maturity value compared term by term and against a lifetime annuity on December 2026 rates — the model printed, no invented rate table.",
    audience: "Compare income, maturity value and term together, never the income alone.",
    linkText: "Open the fixed term annuity comparison →",
  },
  "/annuity-rate-table": {
    title: "Annuity Rate Table UK",
    description: "December 2026 annuity rates per £100,000 at 55 to 75 — single and joint life, level, rising 3% and RPI-linked — from dated published best-buy tables.",
    audience: "Every rate sourced and dated: Hargreaves Lansdown, MoneyHelper and Retirement Line, December 2026.",
    linkText: "Open the annuity rate table →",
  },
  "/salary-sacrifice-car-calculator": {
    title: "Salary Sacrifice Car Calculator UK",
    description: "What a salary sacrifice car really costs each month: tax and National Insurance saved on the sacrificed salary, minus company car Benefit-in-Kind tax at 2026/27 rates, for electric, hybrid and petrol cars.",
    audience: "Compared honestly with paying for the same car from net pay or with a car loan.",
    linkText: "Open the salary sacrifice car calculator →",
  },
  "/miles-per-gallon-calculator": {
    title: "Miles Per Gallon Calculator UK",
    description: "Work out your car's real mpg on the UK imperial gallon from miles driven and litres used — plus litres per 100 km, cost per mile and your annual fuel bill.",
    audience: "UK gallon, not the smaller US gallon most online calculators use.",
    linkText: "Open the miles per gallon calculator →",
  },
  "/uk-inflation-calculator": {
    title: "UK Inflation Calculator",
    description: "What money from any year since 1988 is worth today, from the official ONS Consumer Prices Index — and the pay rise needed since then just to keep up with inflation.",
    audience: "The full ONS CPI table is printed on the page, year by year.",
    linkText: "Open the UK inflation calculator →",
  },
  "/area-calculator": { title: "Area Calculator", description: "Room, flooring and land area in square metres and square feet — shapes, unit conversion, wastage and whole-pack flooring cost.", audience: "UK m² flooring flow with planned wastage versus real overage after pack rounding.", linkText: "Open the area calculator →" },
  "/convert-time-difference": { title: "Time Difference Converter", description: "Convert times between cities with real clock-change dates, plus duration and shift-pay hours.", audience: "Includes the clock-change night warning: a 22:00–06:00 shift can be 7 or 9 real hours.", linkText: "Open the time difference converter →" },
  "/settlement-agreement-calculator": { title: "Settlement Agreement Calculator UK", description: "Your settlement split in full: redundancy, notice, holiday, the £30,000 exemption, PENP, tax and National Insurance.", audience: "Offer versus statutory floor gap shown in pounds and months.", linkText: "Open the settlement agreement calculator →" },
  "/gift-aid-calculator": { title: "Gift Aid Calculator UK", description: "What your charity receives, what it costs you at every tax rate, and whether your tax covers the reclaim.", audience: "Donor and small-donations charity modes in one tool.", linkText: "Open the Gift Aid calculator →" },
  "/attachment-of-earnings-calculator": { title: "Attachment of Earnings Calculator UK", description: "Council tax, court order and DEA deductions from pay — the right table for each system, with cliff-edge warnings.", audience: "Three different systems share one name; this tool keeps them apart.", linkText: "Open the attachment of earnings calculator →" },
  "/salary-after-tax-30000": { title: "£30,000 Salary After Tax UK", description: "Take-home pay on £30,000 for 2026/27: tax, National Insurance, pension and student loan variants, Scotland compared.", audience: "Explains why calculators disagree by a pound or two.", linkText: "Open the £30,000 after tax calculator →" },
  "/auto-enrolment-calculator": { title: "Auto Enrolment Calculator UK", description: "Workplace pension minimum contributions on qualifying earnings — employer and employee cost, eligibility and opt-out exchange.", audience: "Effective percentage of full salary shown, not just the headline 8%.", linkText: "Open the auto enrolment calculator →" },
  "/52-week-holiday-pay-calculator": { title: "52 Week Holiday Pay Calculator UK", description: "Paste weekly pay for the 52-week reference period average — nil-pay, SSP-only and statutory-leave weeks skipped, 104-week cap applied.", audience: "Workings shown week by week: paid weeks used, weeks skipped, how far back it looked.", linkText: "Open the 52 week holiday pay calculator →" },
  "/salary-overpayment-repayment-calculator": { title: "Salary Overpayment Repayment Calculator UK", description: "The net cash you actually received from a gross overpayment, a checker for the amount payroll is demanding, and an affordable repayment plan with a copy-ready letter.", audience: "Gross or net settled with the deduction split shown line by line.", linkText: "Open the salary overpayment calculator →" },
  "/paid-twice-in-one-month-tax-calculator": { title: "Paid Twice in One Month Tax Calculator UK", description: "The tax spike in a double-pay month, the lower tax or refund on the next payment, and the National Insurance and student loan effects that do not reverse.", audience: "Cumulative PAYE worked from your tax month, not a rule of thumb.", linkText: "Open the paid twice tax calculator →" },
  "/week-53-payroll-calculator": { title: "Week 53 Payroll Calculator UK 2026/27", description: "Week 53, 54 and 56 tax, National Insurance, student loan and take-home pay for the extra payday, plus the tax still to pay for the year.", audience: "The CWG2 one-period method with every working line shown.", linkText: "Open the week 53 payroll calculator →" },
  "/council-tax-calculator": {
    title: "Council Tax Calculator UK",
    description: "Your council tax bill by band and nation for 2026/27 — single-person and disabled discounts, second-home and empty-home premiums, 10 or 12 instalments, and the bill as a share of your take-home pay.",
    audience: "Know your total bill but not your council's Band D? Work backwards from the bill itself.",
    linkText: "Open the council tax calculator →",
  },
  "/personal-contract-purchase-calculator": {
    title: "Personal Contract Purchase Calculator UK",
    description: "PCP car finance worked out in full: monthly payment, balloon (GMFV), total to own versus hand back, excess-mileage charges, and an honest comparison with hire purchase and a personal loan on the same figures.",
    audience: "Includes the balloon sinking-fund figure most PCP calculators leave out.",
    linkText: "Open the personal contract purchase calculator →",
  },
  "/payroll-cut-off-date-calculator": {
    title: "Payroll Cut-Off Date Calculator UK",
    description: "Your cut-off date, BACS submission date and pay period for the next 12 pay runs — weekly, fortnightly, four-weekly or monthly, by days-before-payday or a fixed day of the month, with England & Wales bank holidays counted properly.",
    audience: "For employers, payroll managers and bureaux publishing a payroll calendar.",
    linkText: "Open the payroll cut-off calculator →",
  },
  "/pro-rata-holiday-calculator": {
    title: "Pro Rata Holiday Calculator",
    description: "Holiday entitlement for part-time staff and mid-year starters or leavers: the full-time entitlement pro-rated by days worked, in days and hours.",
    audience: "Checked against the statutory 5.6-week floor.",
    linkText: "Open the pro-rata holiday calculator →",
  },
  "/term-time-pay-calculator": {
    title: "Term Time Pay Calculator",
    description: "Term-time-only pay from the full-time salary — working weeks plus the statutory holiday uplift most calculators miss.",
    audience: "Shown per year, per month and per week.",
    linkText: "Open the term-time pay calculator →",
  },
  "/payslip-calculator": {
    title: "Payslip Calculator",
    description: "What your monthly payslip will show: gross pay, tax from your tax code, National Insurance, pension and student loan.",
    audience: "Line by line, before payday.",
    linkText: "Open the payslip calculator →",
  },
  "/reverse-salary-calculator": {
    title: "Required Salary Calculator",
    description: "The reverse salary calculator: name the take-home pay you need — or build it from your rent, bills and savings goal — and see the gross salary that produces it in 2026/27.",
    audience: "Solved to the penny, with the full breakdown at that salary.",
    linkText: "Open the required salary calculator →",
  },
  "/pay-rise-calculator": {
    title: "Pay Rise Calculator",
    description: "Enter a rise as a percentage, an amount or a target salary — and see the extra take-home pay after tax, National Insurance, pension and student loan.",
    audience: "Not just the gross headline.",
    linkText: "Open the pay rise calculator →",
  },
  "/bonus-tax-calculator": {
    title: "Bonus Tax Calculator",
    description: "There is no special bonus tax rate — a bonus is taxed where it lands on your salary. See the Income Tax, National Insurance and student loan on yours, including the 60% trap over £100,000.",
    audience: "And what paying some of it into a pension instead would save.",
    linkText: "Open the bonus tax calculator →",
  },
  "/salary-sacrifice-calculator": {
    title: "Salary Sacrifice Calculator",
    description: "What sacrificing salary into a pension saves in tax AND National Insurance — the cost per £1 in the pension.",
    audience: "The employer NI saving shown on top.",
    linkText: "Open the salary sacrifice calculator →",
  },
  "/student-loan-repayment-calculator": {
    title: "Student Loan Repayment Calculator",
    description: "What you repay each month and year on Plans 1, 2, 4 and 5 and the Postgraduate Loan.",
    audience: "At the 2026/27 GOV.UK thresholds.",
    linkText: "Open the student loan calculator →",
  },
  "/umbrella-company-calculator": {
    title: "Umbrella Company Calculator",
    description: "Take-home pay from the assignment rate, with every deduction shown.",
    audience: "Margin, employer NI, apprenticeship levy, holiday pay, tax and NI.",
    linkText: "Open the umbrella calculator →",
  },
  "/capital-gains-tax-calculator": {
    title: "Capital Gains Tax Calculator",
    description: "The tax on a gain at the 2026/27 rates — £3,000 allowance, 18% inside the basic-rate band, 24% above.",
    audience: "Uses GOV.UK's own method and examples.",
    linkText: "Open the capital gains calculator →",
  },
  "/stamp-duty-calculator": {
    title: "Stamp Duty Calculator",
    description: "Stamp Duty Land Tax on a residential purchase in England or Northern Ireland, slice by slice: standard rates, first-time buyers' relief to £500,000 and the 5% additional-property surcharge.",
    audience: "On £350,000 the standard bill is £7,500 — a first-time buyer pays £2,500.",
    linkText: "Open the stamp duty calculator →",
  },
  "/stone-to-kg-converter": {
    title: "Stone to Kg Converter",
    description: "Stones and pounds into kilograms — enter both parts for the exact figure, with the formula.",
    audience: "The full conversion table from 1 to 60 stone, half-stone combinations included.",
    linkText: "Open the stone to kg converter →",
  },
  "/kg-to-stone-converter": {
    title: "Kg to Stone Converter",
    description: "Kilograms split into stones and pounds — 76 kg is 11 st 13.6 lb — with the formula.",
    audience: "A kilogram-by-kilogram table from 40 to 150 kg.",
    linkText: "Open the kg to stone converter →",
  },
  "/miles-to-km-converter": {
    title: "Miles to Km Converter",
    description: "Miles to kilometres and back again, with the 5K, 10K and marathon distances worked out.",
    audience: "The full 1–100 mile table included.",
    linkText: "Open the miles to km converter →",
  },
  "/cm-to-inches-converter": {
    title: "Cm to Inches Converter",
    description: "Centimetres to inches — and to feet and inches for heights — with the formula.",
    audience: "A full table from 1 to 200 cm.",
    linkText: "Open the cm to inches converter →",
  },
  "/litres-to-gallons-converter": {
    title: "Litres to Gallons Converter",
    description: "Litres into UK imperial gallons for fuel and mpg figures — with US gallons shown separately.",
    audience: "The full 1–100 litre table included.",
    linkText: "Open the litres to gallons converter →",
  },
  "/cms-calculator": {
    title: "CMS Calculator",
    description: "Child maintenance under the Child Maintenance Service: the weekly figure on the standard rates from the paying parent's gross income.",
    audience: "For the Direct Pay and Collect & Pay arrangements.",
    linkText: "Open the CMS calculator →",
  },
  "/us/texas-paycheck-calculator": {
    title: "Texas Paycheck Calculator",
    description: "Net pay on a Texas salary or hourly wage under the 2026 IRS rules: federal income tax withholding, Social Security and Medicare worked out line by line.",
    audience: "A Texas state income tax line of exactly $0, because Texas has none.",
    linkText: "Open the Texas paycheck calculator →",
  },
  "/us/ohio-paycheck-calculator": {
    title: "Ohio Paycheck Calculator",
    description: "Net pay on an Ohio salary or hourly wage under the 2026 rules: federal tax and FICA, and the Ohio HB 96 flat tax (0% on the first $26,050, then 2.75%).",
    audience: "Plus your city income tax and school district tax where they apply.",
    linkText: "Open the Ohio paycheck calculator →",
  },
  "/us/colorado-paycheck-calculator": {
    title: "Colorado Paycheck Calculator",
    description: "Net pay on a Colorado salary under the 2026 rules: federal tax and FICA, the flat 4.40% state tax on federal taxable income, and the 0.44% employee FAMLI premium.",
    audience: "Plus the Denver head tax if you work in Denver.",
    linkText: "Open the Colorado paycheck calculator →",
  },
  "/us/arizona-paycheck-calculator": {
    title: "Arizona Paycheck Calculator",
    description: "Net pay on an Arizona salary under the 2026 rules: federal tax and FICA plus Arizona's flat 2.5% income tax — the lowest flat rate in the country — after the state standard deduction.",
    audience: "No city or local income tax anywhere in Arizona.",
    linkText: "Open the Arizona paycheck calculator →",
  },
  "/us/florida-paycheck-calculator": {
    title: "Florida Paycheck Calculator",
    description: "Net pay on a Florida salary under the 2026 rules: federal income tax, Social Security and Medicare only — Florida has no state income tax, so the state line is exactly $0.",
    audience: "See what the missing state tax is worth against a taxed state.",
    linkText: "Open the Florida paycheck calculator →",
  },
  "/us/illinois-paycheck-calculator": {
    title: "Illinois Paycheck Calculator",
    description: "Net pay on an Illinois salary under the 2026 rules: federal tax and FICA plus the flat 4.95% state tax after the $2,925 personal exemption — and no Chicago city tax.",
    audience: "Set your IL-W-4 exemption count for an exact figure.",
    linkText: "Open the Illinois paycheck calculator →",
  },
  "/us/north-carolina-paycheck-calculator": {
    title: "North Carolina Paycheck Calculator",
    description: "Net pay on a North Carolina salary under the 2026 rules: federal tax and FICA plus the flat 3.99% state tax after NC's own standard deduction and the child deduction.",
    audience: "Parents: the per-child deduction is modelled, not skipped.",
    linkText: "Open the North Carolina paycheck calculator →",
  },
  "/us/pennsylvania-paycheck-calculator": {
    title: "Pennsylvania Paycheck Calculator",
    description: "Net pay on a Pennsylvania salary under the 2026 rules: federal tax and FICA, the 3.07% state tax, your local earned income tax, and the 0.07% employee UC contribution.",
    audience: "Philadelphia wage-tax presets included — resident and non-resident.",
    linkText: "Open the Pennsylvania paycheck calculator →",
  },
  "/us/new-jersey-paycheck-calculator": {
    title: "New Jersey Paycheck Calculator",
    description: "Net pay on a New Jersey salary under the 2026 rules: federal tax and FICA, the graduated NJ income tax, and the UI, TDI and FLI worker contributions at the official 2026 rates and caps.",
    audience: "All eight lines of a real NJ stub, including the capped ones.",
    linkText: "Open the New Jersey paycheck calculator →",
  },
  "/us/oregon-paycheck-calculator": {
    title: "Oregon Paycheck Calculator",
    description: "Net pay on an Oregon salary under the 2026 rules: federal tax and FICA, Oregon income tax with the federal tax subtraction, the 0.1% statewide transit tax and 0.6% Paid Leave Oregon.",
    audience: "The federal subtraction most calculators skip — worth about $678 a year at $75,000.",
    linkText: "Open the Oregon paycheck calculator →",
  },
  "/au/tax-rate-calculator": {
    title: "Australia Tax Rate Calculator",
    description: "Income tax and the Medicare levy on any Australian income under the ATO 2025–26 rates — your marginal and effective tax rate side by side.",
    audience: "For residents and non-residents alike.",
    linkText: "Open the Australia tax rate calculator →",
  },
  "/salary-calculator-switzerland": {
    title: "Salary Calculator Switzerland",
    description: "Net pay on a Swiss salary under the 2026 rules for all 26 cantons: AHV/IV/EO, ALV, pension and federal, cantonal and municipal tax, line by line.",
    audience: "For employees in Switzerland — and anyone weighing a Swiss job offer.",
    linkText: "Open the Switzerland salary calculator →",
  },
};
export interface ToolIndexEntry {
  href: string;
  title: string;
  category: string;
  icon: string;
  keywords: string;
  /** Card wording for the homepage directory (CARD_COPY_BY_HREF). */
  cardTitle: string;
  description: string;
  audience: string;
  linkText: string;
  /** Country section the tool belongs to (COUNTRY_ORDER). */
  country: string;
}

function categoryFor(href: string, flag: string): string {
  if (flag === "🇺🇸") return "US";
  if (flag === "🇦🇺") return "Australia";
  if (flag === "🇨🇭") return "Switzerland";
  if (flag === "🏴󠁧󠁢󠁳󠁣󠁴󠁿") return "Scotland";
  if (CATEGORY_BY_HREF[href]) return CATEGORY_BY_HREF[href];
  if (href.includes("converter")) return "Converters";
  return "Pay & Salary";
}

function countryFor(category: string): string {
  if (
    category === "Scotland" ||
    category === "US" ||
    category === "Australia" ||
    category === "Switzerland"
  ) {
    return category;
  }
  return "UK";
}

export const TOOLS_INDEX: ToolIndexEntry[] = AppConfig.nav
  .filter((item) => item.href !== "/" && item.href !== "/blog")
  .map((item) => {
    const copy = CARD_COPY_BY_HREF[item.href];
    const category = categoryFor(item.href, item.flag);
    return {
      href: item.href,
      title: item.label,
      category,
      icon: item.icon,
      keywords: KEYWORDS_BY_HREF[item.href] ?? "",
      cardTitle: copy?.title ?? item.label,
      description: copy?.description ?? "",
      audience: copy?.audience ?? "",
      linkText: copy?.linkText ?? "Open the calculator →",
      country: countryFor(category),
    };
  });

export interface SearchEntry {
  href: string;
  title: string;
  kind: "Calculator" | "Guide" | "Page" | "Article";
  haystack: string;
}

/** Tools + guides + site pages as one static search list. */
export const STATIC_SEARCH_INDEX: SearchEntry[] = [
  ...TOOLS_INDEX.map((tool) => ({
    href: tool.href,
    title: tool.title,
    kind: "Calculator" as const,
    haystack:
      `${tool.title} ${tool.category} ${tool.keywords} ${tool.href}`.toLowerCase(),
  })),
  ...AppConfig.guides.map((guide) => ({
    href: guide.href,
    title: guide.label,
    kind: "Guide" as const,
    haystack: `${guide.label} ${guide.href} ssp statutory sick pay guide`.toLowerCase(),
  })),
  ...AppConfig.siteLinks
    .filter((item) => item.href !== "/blog")
    .map((item) => ({
      href: item.href,
      title: item.label,
      kind: "Page" as const,
      haystack: `${item.label} ${item.href}`.toLowerCase(),
    })),
  {
    href: "/blog",
    title: "Blog",
    kind: "Page" as const,
    haystack: "blog articles guides news payroll",
  },
];
