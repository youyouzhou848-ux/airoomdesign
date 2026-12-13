import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-bathroom-design");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-bathroom-design" />;
}
