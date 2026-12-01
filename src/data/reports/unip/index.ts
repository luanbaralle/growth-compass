import unipLogo from "@/assets/reports/unip/unip-logo.jpg";
import printAdsSerp from "@/assets/reports/unip/print-ads-serp.png";
import printMobile from "@/assets/reports/unip/print-mobile.png";
import { unipJulho } from "./julho";
import { unipAgosto } from "./agosto";
import { unipSetembro } from "./setembro";
import { unipOutubro } from "./outubro";
import { unipNovembro } from "./novembro";
import type { ReportCompany, ReportMonth } from "../types";

export const unipReports: ReportCompany = {
  slug: "unip",
  name: "UNIP",
  legalName: "UNIP Polo Caraguatatuba",
  region: "Caraguatatuba · São Sebastião · Ilhabela",
  platform: "Google Ads",
  logo: unipLogo,
  carouselImages: [printMobile, printAdsSerp],
  carouselStyle: "card",
  conversionLabel: "Conversões",
  months: [unipJulho, unipAgosto, unipSetembro, unipOutubro, unipNovembro],
};

export function getUnipMonth(slug: string): ReportMonth | undefined {
  return unipReports.months.find((m) => m.slug === slug);
}
