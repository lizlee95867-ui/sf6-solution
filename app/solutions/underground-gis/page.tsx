import type { Metadata } from "next";
import { buildByNeedMetadata, ByNeedSolutionPage } from "../by-need-page-helper";

export const metadata: Metadata = buildByNeedMetadata("underground-gis");

export default function UndergroundGisPage() {
  return <ByNeedSolutionPage slug="underground-gis" />;
}
