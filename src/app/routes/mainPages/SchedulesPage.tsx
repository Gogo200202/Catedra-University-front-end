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
import { SemesterBlock } from "../../../features/education/components/ScheduleBlocks.tsx";
import { programmeVisuals } from "../../../features/education/components/scheduleVisuals.ts";
import { scheduleProgrammes } from "../../../data/schedules.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

export function SchedulesPage() {
  const { t, lang } = useLanguage();
  const [expandedProgramme, setExpandedProgramme] = useState<string>("kst-ba");

  return (
    <Box>
      <PageHero titleKey="education.schedules" subtitleKey="pages.schedulesSubtitle" />
      <Container sx={{ py: 5, maxWidth: 980 }}>
        <Stack spacing={3}>
          {scheduleProgrammes.map((programme) => {
            const visual = programmeVisuals[programme.id];
            const expanded = expandedProgramme === programme.id;

            return (
              <Paper
                key={programme.id}
                elevation={expanded ? 4 : 1}
                sx={{
                  overflow: "hidden",
                  borderRadius: 2,
                  transition: "box-shadow 0.2s ease",
                }}
              >
                <Accordion
                  expanded={expanded}
                  onChange={(_, isOpen) => setExpandedProgramme(isOpen ? programme.id : "")}
                  elevation={0}
                  disableGutters
                >
                  <AccordionSummary
                    expandIcon={<ExpandMore sx={{ color: "common.white" }} />}
                    sx={{
                      background: visual?.gradient,
                      "& .MuiAccordionSummary-content": { my: 2 },
                    }}
                  >
                    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                      {visual && <visual.Icon sx={{ fontSize: 38, color: "rgba(255,255,255,0.92)" }} />}
                      <Box>
                        <Typography
                          variant="h6"
                          component="h2"
                          sx={{ color: "common.white", fontWeight: 700, lineHeight: 1.25 }}
                        >
                          {programme.name[lang]}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.85)" }}>
                          {programme.abbreviation} · {programme.semesters.length}{" "}
                          {t("education.semestersLabel").toLowerCase()} ·{" "}
                          {programme.semesters[0].schedule.academicYear}
                        </Typography>
                      </Box>
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 3, pb: 4 }}>
                    <Stack spacing={1.5}>
                      {programme.semesters.map((item) => (
                        <SemesterBlock
                          key={`${item.season}-${item.semester}`}
                          programmeId={programme.id}
                          item={item}
                          defaultOpen={item === programme.semesters[0]}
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
