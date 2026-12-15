import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("interior-ai-alternative");

export default function Page() {
  return <ConfiguredToolLandingPage slug="interior-ai-alternative" />;
}
