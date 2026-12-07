import type { Metadata } from "next";
import { buildByNeedMetadata, ByNeedSolutionPage } from "../by-need-page-helper";

export const metadata: Metadata = buildByNeedMetadata("cold-climate-substations");

export default function ColdClimateSubstationsPage() {
  return <ByNeedSolutionPage slug="cold-climate-substations" />;
}
