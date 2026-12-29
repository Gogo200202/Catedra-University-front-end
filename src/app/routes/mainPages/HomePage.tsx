import Box from "@mui/material/Box";
import { HeroSlider } from "../../../features/home/components/HeroSlider.tsx";
import { SystemsLinks } from "../../../features/systems/components/SystemsLinks.tsx";
import { ProgrammesSection } from "../../../features/home/components/ProgrammesSection.tsx";
import { WelcomeSection } from "../../../features/home/components/WelcomeSection.tsx";

export function HomePage() {
  return (
    <Box>
      <HeroSlider />
      <SystemsLinks />
      <ProgrammesSection />
      <WelcomeSection />
    </Box>
  );
}
