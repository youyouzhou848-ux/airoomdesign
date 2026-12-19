import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-room-decorator");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-room-decorator" />;
}
