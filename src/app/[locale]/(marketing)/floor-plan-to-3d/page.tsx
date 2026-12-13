import {
  ConfiguredToolLandingPage,
  buildToolLandingMetadata,
} from "@/components/room/configured-tool-page";

export const metadata = buildToolLandingMetadata("floor-plan-to-3d");

export default function Page() {
  return <ConfiguredToolLandingPage slug="floor-plan-to-3d" />;
}
