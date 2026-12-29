import Computer from "@mui/icons-material/Computer";
import Engineering from "@mui/icons-material/Engineering";
import Lan from "@mui/icons-material/Lan";
import Security from "@mui/icons-material/Security";

export interface ProgrammeVisualConfig {
  gradient: string;
  Icon: typeof Computer;
}

export const programmeVisuals: Record<string, ProgrammeVisualConfig> = {
  "kst-ba": { gradient: "linear-gradient(135deg, #0d3b66, #2d7fc1)", Icon: Computer },
  "ctcs-ba": { gradient: "linear-gradient(135deg, #311b92, #5e35b1)", Icon: Lan },
  "sta-ma": { gradient: "linear-gradient(135deg, #00695c, #26a69a)", Icon: Engineering },
  "cns-ma": { gradient: "linear-gradient(135deg, #bf360c, #ff7043)", Icon: Security },
};
