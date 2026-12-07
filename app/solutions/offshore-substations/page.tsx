import type { Metadata } from "next";
import { buildByNeedMetadata, ByNeedSolutionPage } from "../by-need-page-helper";

export const metadata: Metadata = buildByNeedMetadata("offshore-substations");

export default function OffshoreSubstationsPage() {
  return <ByNeedSolutionPage slug="offshore-substations" />;
}
