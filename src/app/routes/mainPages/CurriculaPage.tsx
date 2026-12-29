import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { PageHero } from "../../../features/layout/components/PageHero.tsx";
import { CurriculumSemesterBlock } from "../../../features/education/components/CurriculumBlocks.tsx";
import { levelConfigs } from "../../../features/education/components/curriculumLevels.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

export function CurriculaPage() {
  const { t } = useLanguage();
  const [expandedLevel, setExpandedLevel] = useState<string>("bachelor");

  return (
    <Box>
      <PageHero titleKey="education.curricula" subtitleKey="pages.curriculaSubtitle" />
      <Container sx={{ py: 5, maxWidth: 980 }}>
        <Stack spacing={3}>
          {levelConfigs.map(({ id, titleKey, subtitleKey, gradient, Icon, curriculum }) => {
            const totalCourses = curriculum.reduce((sum, semester) => sum + semester.courses.length, 0);
            const expanded = expandedLevel === id;

            return (
              <Paper
                key={id}
                elevation={expanded ? 4 : 1}
                sx={{
                  overflow: "hidden",
                  borderRadius: 2,
                  transition: "box-shadow 0.2s ease",
                }}
              >
                <Accordion
                  expanded={expanded}
                  onChange={(_, isOpen) => setExpandedLevel(isOpen ? id : "")}
                  elevation={0}
                  disableGutters
                >
                  <AccordionSummary
                    expandIcon={<ExpandMore sx={{ color: "common.white" }} />}
                    sx={{
                      background: gradient,
                      "& .MuiAccordionSummary-content": { my: 2 },
                    }}
                  >
                    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                      <Icon sx={{ fontSize: 38, color: "rgba(255,255,255,0.92)" }} />
                      <Box>
                        <Typography
                          variant="h6"
                          component="h2"
                          sx={{ color: "common.white", fontWeight: 700, lineHeight: 1.25 }}
                        >
                          {t(titleKey)}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.85)" }}>
                          {curriculum.length} {t("education.semestersLabel")} · {totalCourses}{" "}
                          {t("curricula.course").toLowerCase()}
                        </Typography>
                      </Box>
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 3, pb: 4 }}>
                    <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                      {t(subtitleKey)}
                    </Typography>
                    <Stack spacing={1.5}>
                      {curriculum.map((semester) => (
                        <CurriculumSemesterBlock
                          key={semester.semester}
                          levelId={id}
                          levelTitle={t(titleKey)}
                          semester={semester}
                          defaultOpen={semester.semester === 1 && id === "bachelor"}
                        />
                      ))}
                    </Stack>
                  </AccordionDetails>
                </Accordion>
              </Paper>
            );
          })}
        </Stack>
      </Container>
    </Box>
  );
}
