import type { Metadata } from "next";
import { buildByNeedMetadata, ByNeedSolutionPage } from "../by-need-page-helper";

export const metadata: Metadata = buildByNeedMetadata("sf6-cylinder-storage");

export default function Sf6CylinderStoragePage() {
  return <ByNeedSolutionPage slug="sf6-cylinder-storage" />;
}
