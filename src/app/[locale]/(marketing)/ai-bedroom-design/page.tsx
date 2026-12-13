import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-bedroom-design");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-bedroom-design" />;
}
