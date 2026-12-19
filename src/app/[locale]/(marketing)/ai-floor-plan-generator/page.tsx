import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-floor-plan-generator");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-floor-plan-generator" />;
}
