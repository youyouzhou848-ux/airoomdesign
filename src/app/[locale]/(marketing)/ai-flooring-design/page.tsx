import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-flooring-design");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-flooring-design" />;
}
