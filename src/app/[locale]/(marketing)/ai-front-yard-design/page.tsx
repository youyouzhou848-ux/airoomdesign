import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-front-yard-design");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-front-yard-design" />;
}
