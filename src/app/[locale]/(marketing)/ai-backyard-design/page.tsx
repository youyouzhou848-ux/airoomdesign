import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-backyard-design");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-backyard-design" />;
}
