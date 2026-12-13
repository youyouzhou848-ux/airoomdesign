import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-living-room-design");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-living-room-design" />;
}
