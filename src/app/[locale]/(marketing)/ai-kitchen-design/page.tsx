import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-kitchen-design");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-kitchen-design" />;
}
