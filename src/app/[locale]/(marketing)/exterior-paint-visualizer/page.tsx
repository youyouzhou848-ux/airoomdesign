import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("exterior-paint-visualizer");

export default function Page() {
  return <ConfiguredToolLandingPage slug="exterior-paint-visualizer" />;
}
