import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("roomgpt-alternative");

export default function Page() {
  return <ConfiguredToolLandingPage slug="roomgpt-alternative" />;
}
