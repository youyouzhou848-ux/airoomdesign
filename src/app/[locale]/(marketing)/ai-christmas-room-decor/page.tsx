import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-christmas-room-decor");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-christmas-room-decor" />;
}
