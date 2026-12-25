import { Experience } from "@/components/Experience";
import { MobileOnlyGate } from "@/components/mobile-gate";

export default function Page() {
  return (
    <MobileOnlyGate>
      <Experience />
    </MobileOnlyGate>
  );
}
