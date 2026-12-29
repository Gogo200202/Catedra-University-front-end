import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBack from "@mui/icons-material/ArrowBack";
import Language from "@mui/icons-material/Language";
import MailOutlined from "@mui/icons-material/MailOutlined";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import Public from "@mui/icons-material/Public";
import School from "@mui/icons-material/School";
import { Link } from "react-router";
import type { Professor } from "../../../../api/professorsApi.ts";
import { useLanguage } from "../../../../i18n/useLanguage.ts";
import { BulletList, LocalizedChips, Section } from "./ProfileBlocks.tsx";
import { buildProfileContent, localized } from "./teacherProfileUtils.ts";

interface TeacherProfileSectionsProps {
  professor: Professor;
  deleteError: boolean;
}

export function TeacherProfileSections({ professor, deleteError }: TeacherProfileSectionsProps) {
  const { t, lang } = useLanguage();
  const education = professor.Education ?? {};
  const teaching = professor.Teaching_Activity ?? {};
  const competence = professor.Professional_Competences ?? {};
  const publications = professor.Publications ?? {};
  const citations = professor.Citations ?? {};
  const contact = professor.Contact_Information ?? {};
  const { researchInterests, summaryIndicators, bookLines, selectedPublicationLines, achievementLines, membershipLines } =
    buildProfileContent(professor, lang);

  return (
    <Container sx={{ py: 5, maxWidth: 900 }}>
      <Stack spacing={2.5}>
        {deleteError && <Alert severity="error">{t("teachers.deleteError")}</Alert>}

        <Section title={t("teachers.section.education")}>
          <Stack spacing={2}>
            {(localized(education.university, lang) || localized(education.major, lang)) && (
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <School sx={{ color: "secondary.main", fontSize: 20 }} />
                <Typography variant="body2">
                  {[localized(education.university, lang), localized(education.major, lang)]
                    .filter(Boolean)
                    .join(" — ")}
                </Typography>
              </Stack>
            )}
            {(education.academicDegrees ?? []).length > 0 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  {t("teachers.label.degrees")}
                </Typography>
                <Stack spacing={1}>
                  {(education.academicDegrees ?? []).map((degree, index) => (
                    <Box key={`${index}-${localized(degree.degree, lang)}`}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {[
                          localized(degree.degree, lang),
                          localized(degree.dateAcquired, lang),
                          localized(degree.scientificSpecialty, lang),
                        ]
                          .filter(Boolean)
                          .join(" — ")}
                      </Typography>
                      {localized(degree.dissertationTitle, lang) && (
                        <Typography variant="caption" sx={{ color: "text.disabled", fontStyle: "italic" }}>
                          „{localized(degree.dissertationTitle, lang)}“
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Stack>
              </Box>
            )}
            {(education.academicTitles ?? []).length > 0 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  {t("teachers.label.titles")}
                </Typography>
                <BulletList
                  items={(education.academicTitles ?? []).map((title) =>
                    [
                      localized(title.title, lang),
                      localized(title.dateAcquired, lang),
                      localized(title.scientificSpecialty, lang),
                    ]
                      .filter(Boolean)
                      .join(" — "),
                  )}
                />
              </Box>
            )}
            <LocalizedChips values={education.fieldsOfHigherEducation ?? []} lang={lang} />
            <LocalizedChips values={education.professionalFields ?? []} lang={lang} />
            {researchInterests.length > 0 && <LocalizedChips values={researchInterests} lang={lang} />}
          </Stack>
        </Section>

        <Section title={t("teachers.section.teaching")}>
          <Grid container spacing={3}>
            {(
              [
                ["education.bachelor", teaching.bachelorsCourses ?? []],
                ["education.master", teaching.mastersCourses ?? []],
                ["education.doctoral", teaching.phdCourses ?? []],
              ] as const
            ).map(([labelKey, courses]) => {
              const items = courses.map((course) => localized(course, lang)).filter(Boolean);
              return items.length ? (
                <Grid key={labelKey} size={{ xs: 12, sm: 4 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                    {t(labelKey)}
                  </Typography>
                  <BulletList items={items} />
                </Grid>
              ) : null;
            })}
          </Grid>
        </Section>

        <Section title={t("teachers.section.competences")}>
          <Stack spacing={2}>
            {(competence.programmingLanguages ?? []).length > 0 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  {t("teachers.comp.programmingLanguages")}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", rowGap: 1 }}>
                  {(competence.programmingLanguages ?? []).map((skill, index) => {
                    const language = localized(skill.language, lang);
                    const level = localized(skill.proficiencyLevel, lang);
                    return (
                      <Chip
                        key={`${index}-${language}`}
                        label={[language, level].filter(Boolean).join(" · ")}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    );
                  })}
                </Stack>
              </Box>
            )}
            {(
              [
                ["teachers.comp.technologies", competence.technologies ?? []],
                ["teachers.comp.frameworks", competence.frameworks ?? []],
                ["teachers.comp.databases", competence.databases ?? []],
                ["teachers.comp.platforms", competence.platforms ?? []],
              ] as const
            ).map(([key, values]) => {
              const items = values.map((value) => localized(value, lang)).filter(Boolean);
              return items.length ? (
                <Box key={key}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                    {t(key)}
                  </Typography>
                  <LocalizedChips values={values} lang={lang} />
                </Box>
              ) : null;
            })}
            <LocalizedChips values={competence.otherTechnicalSkills ?? []} lang={lang} />
          </Stack>
        </Section>

        {(professor.Foreign_Languages ?? []).length > 0 && (
          <Section title={t("teachers.section.languages")}>
            <Stack spacing={1}>
              {(professor.Foreign_Languages ?? []).map((language, index) => {
                const namePart = localized(language.languageName, lang);
                const levels = [
                  `${t("teachers.reading")}: ${localized(language.readingLevel, lang)}`,
                  `${t("teachers.writing")}: ${localized(language.writingLevel, lang)}`,
                  `${t("teachers.speaking")}: ${localized(language.speakingLevel, lang)}`,
                ].filter((part) => !part.endsWith(": "));
                return (
                  <Stack
                    key={`${index}-${namePart}`}
                    direction={{ xs: "column", sm: "row" }}
                    spacing={{ xs: 0.25, sm: 2 }}
                  >
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", minWidth: 140 }}>
                      <Language sx={{ fontSize: 17, color: "secondary.main" }} />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {namePart}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      {levels.join(" · ")}
                    </Typography>
                  </Stack>
                );
              })}
            </Stack>
          </Section>
        )}

        {(professor.Work_Experience ?? []).length > 0 && (
          <Section title={t("teachers.section.workExperience")}>
            <Stack spacing={2.5}>
              {(professor.Work_Experience ?? []).map((entry, index) => {
                const from = localized(entry.period?.from, lang);
                const to = localized(entry.period?.to, lang);
                return (
                  <Box key={`${index}-${localized(entry.organization, lang)}`}>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "baseline", flexWrap: "wrap" }}>
                      {(from || to) && (
                        <Chip
                          label={`${from} – ${to}`}
                          size="small"
                          sx={{ bgcolor: "primary.main", color: "common.white", fontWeight: 700 }}
                        />
                      )}
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {[localized(entry.organization, lang), localized(entry.position, lang)]
                          .filter(Boolean)
                          .join(" — ")}
                      </Typography>
                    </Stack>
                    {localized(entry.description, lang) && (
                      <Typography variant="caption" sx={{ color: "text.disabled", display: "block", mt: 0.5 }}>
                        {localized(entry.description, lang)}
                      </Typography>
                    )}
                  </Box>
                );
              })}
            </Stack>
          </Section>
        )}

        {(professor.Participation_in_Research_Projects ?? []).length > 0 && (
          <Section title={t("teachers.section.projects")}>
            <Stack spacing={2}>
              {(professor.Participation_in_Research_Projects ?? []).map((project, index) => (
                <Box key={`${index}-${localized(project.projectName, lang)}`}>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {localized(project.projectName, lang)}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                    {[
                      localized(project.period, lang),
                      localized(project.fundingOrganization, lang),
                      localized(project.contractNumber, lang),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </Typography>
                  {localized(project.projectRole, lang) && (
                    <Chip
                      label={localized(project.projectRole, lang)}
                      size="small"
                      color="secondary"
                      variant="outlined"
                      sx={{ mt: 0.75 }}
                    />
                  )}
                </Box>
              ))}
            </Stack>
          </Section>
        )}

        <Section title={t("teachers.section.publications")}>
          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", rowGap: 1, mb: 2.5 }}>
            <Chip
              label={`${summaryIndicators.numberOfScientificArticles ?? 0} ${t("teachers.pub.articles")}`}
              size="small"
              color="primary"
            />
            <Chip
              label={`${summaryIndicators.numberOfInternationalReports ?? 0} ${t("teachers.pub.international")}`}
              size="small"
              variant="outlined"
            />
            <Chip
              label={`${summaryIndicators.numberOfNationalReports ?? 0} ${t("teachers.pub.national")}`}
              size="small"
              variant="outlined"
            />
          </Stack>
          <BulletList items={bookLines} />
          {(publications.selectedScientificPublications ?? []).length > 0 && <Divider sx={{ my: 2 }} />}
          {(publications.selectedScientificPublications ?? []).length > 0 && (
            <>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                {t("teachers.pub.selected")}
              </Typography>
              <BulletList items={selectedPublicationLines} />
            </>
          )}
        </Section>

        {Object.values(citations).some((value) => typeof value === "number" && value > 0) && (
          <Section title={t("teachers.section.citations")}>
            <Grid container spacing={2}>
              {(
                [
                  [citations.citationsByForeignAuthors ?? 0, "teachers.cit.foreign"],
                  [citations.citationsByBulgarianAuthors ?? 0, "teachers.cit.bulgarian"],
                  [citations.totalCitations ?? 0, "teachers.cit.total"],
                ] as const
              ).map(([value, key]) => (
                <Grid key={key} size={{ xs: 4 }}>
                  <Paper elevation={0} sx={{ p: 2, textAlign: "center", bgcolor: "action.hover" }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: "primary.main" }}>
                      {value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      {t(key)}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Section>
        )}

        {(achievementLines.some(Boolean) || membershipLines.some(Boolean)) && (
          <Section title={t("teachers.section.achievements")}>
            <BulletList items={[...achievementLines, ...membershipLines]} />
          </Section>
        )}

        <Section title={t("teachers.section.contacts")}>
          <Stack spacing={1}>
            {(contact.phoneNumbers ?? []).map((phone) => (
              <Stack key={phone} direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <PhoneOutlined sx={{ fontSize: 18, color: "secondary.main" }} />
                <Typography variant="body2">{phone}</Typography>
              </Stack>
            ))}
            {(contact.emails ?? []).map((email) => (
              <Stack key={email} direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <MailOutlined sx={{ fontSize: 18, color: "secondary.main" }} />
                <Typography variant="body2">{email}</Typography>
              </Stack>
            ))}
            {localized(contact.personalWebsite, lang) && (
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Public sx={{ fontSize: 18, color: "secondary.main" }} />
                <MuiLink href={localized(contact.personalWebsite, lang)} target="_blank" rel="noreferrer">
                  {localized(contact.personalWebsite, lang)}
                </MuiLink>
              </Stack>
            )}
            {(contact.researchNetworkProfiles ?? []).length > 0 && (
              <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", rowGap: 1, mt: 0.5 }}>
                {(contact.researchNetworkProfiles ?? []).map((networkProfile) => (
                  <Chip key={networkProfile} label={networkProfile} size="small" variant="outlined" />
                ))}
              </Stack>
            )}
          </Stack>
        </Section>

        <Box
          component={Link}
          to="/teachers"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            color: "secondary.main",
            fontWeight: 700,
            textDecoration: "none",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          <ArrowBack fontSize="small" />
          {t("teachers.backToList")}
        </Box>
      </Stack>
    </Container>
  );
}
