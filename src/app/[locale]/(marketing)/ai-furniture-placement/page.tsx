import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("ai-furniture-placement");

export default function Page() {
  return <ConfiguredToolLandingPage slug="ai-furniture-placement" />;
}
