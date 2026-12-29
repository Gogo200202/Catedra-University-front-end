import Engineering from "@mui/icons-material/Engineering";
import School from "@mui/icons-material/School";
import Science from "@mui/icons-material/Science";
import {
  kstBachelorCurriculum,
  kstDoctoralCurriculum,
  kstMasterCurriculum,
} from "../../../data/curricula.ts";
import type { CurriculumSemester } from "../../../data/curricula.ts";
import type { TranslationKey } from "../../../i18n/translations.ts";

export interface LevelConfig {
  id: string;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  gradient: string;
  Icon: typeof School;
  curriculum: CurriculumSemester[];
}

export const levelConfigs: LevelConfig[] = [
  {
    id: "bachelor",
    titleKey: "education.bachelor",
    subtitleKey: "pages.bachelorSubtitle",
    gradient: "linear-gradient(135deg, #0d3b66, #2d7fc1)",
    Icon: School,
    curriculum: kstBachelorCurriculum,
  },
  {
    id: "master",
    titleKey: "education.master",
    subtitleKey: "pages.masterSubtitle",
    gradient: "linear-gradient(135deg, #283593, #5c6bc0)",
    Icon: Engineering,
    curriculum: kstMasterCurriculum,
  },
  {
    id: "doctoral",
    titleKey: "education.doctoral",
    subtitleKey: "pages.doctoralSubtitle",
    gradient: "linear-gradient(135deg, #00695c, #26a69a)",
    Icon: Science,
    curriculum: kstDoctoralCurriculum,
  },
];
