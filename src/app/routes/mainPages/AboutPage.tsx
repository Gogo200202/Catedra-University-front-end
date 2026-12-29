import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Verified from "@mui/icons-material/Verified";
import { PageHero } from "../../../features/layout/components/PageHero.tsx";
import { HeadOfDeptCard } from "../../../features/department/components/HeadOfDeptCard.tsx";
import { accreditationItems, historyMilestones } from "../../../data/department.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

export function AboutPage() {
  const { t, lang } = useLanguage();

  return (
    <Box>
      <PageHero titleKey="pages.aboutTitle" subtitleKey="pages.aboutSubtitle" />
      <Container sx={{ py: 6 }}>
        <Stack spacing={1} sx={{ mb: 3 }}>
          <Typography variant="overline" sx={{ color: "secondary.main", fontWeight: 700 }}>
            {t("about.overline")}
          </Typography>
          <Typography variant="h4" component="h2" sx={{ color: "primary.main", fontWeight: 700 }}>
            {t("welcome.title")}
          </Typography>
        </Stack>

        <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 820 }}>
          {t("about.universityText")}
        </Typography>
        <Stack spacing={2} sx={{ mt: 2, maxWidth: 820 }}>
          <Typography variant="body1" sx={{ color: "text.secondary" }}>
            {t("welcome.p1")}
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary" }}>
            {t("welcome.p2")}
          </Typography>
        </Stack>

        <Box sx={{ mt: 7 }}>
          <Typography variant="h5" component="h3" sx={{ color: "primary.main", fontWeight: 700, mb: 3 }}>
            {t("aboutUs.headOfDept")}
          </Typography>
          <Box sx={{ maxWidth: 560 }}>
            <HeadOfDeptCard />
          </Box>
        </Box>

        <Box sx={{ mt: 7 }}>
          <Typography variant="h5" component="h3" sx={{ color: "primary.main", fontWeight: 700, mb: 3 }}>
            {t("about.historyTitle")}
          </Typography>
          <Box sx={{ maxWidth: 860, position: "relative" }}>
            <Box
              sx={{
                position: "absolute",
                left: 39,
                top: 12,
                bottom: 12,
                width: 2,
                bgcolor: "divider",
                display: { xs: "none", sm: "block" },
              }}
            />
            <List disablePadding>
              {historyMilestones.map((milestone) => (
                <ListItem key={milestone.year} disableGutters sx={{ pb: 3 }}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={{ xs: 1.5, sm: 3 }}
                    sx={{ width: "100%", alignItems: "flex-start" }}
                  >
                    <Chip
                      label={milestone.year}
                      sx={{
                        bgcolor: "primary.main",
                        color: "common.white",
                        fontWeight: 700,
                        minWidth: 80,
                        position: "relative",
                        zIndex: 1,
                      }}
                    />
                    <Paper elevation={1} sx={{ p: 2.5, flexGrow: 1 }}>
                      <Typography variant="body1" sx={{ color: "text.secondary" }}>
                        {milestone.text[lang]}
                      </Typography>
                    </Paper>
                  </Stack>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>

        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" component="h3" sx={{ color: "primary.main", fontWeight: 700, mb: 3 }}>
            {t("about.accreditationTitle")}
          </Typography>
          <Grid container spacing={3}>
            {accreditationItems.map((item) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Paper
                  elevation={1}
                  sx={{
                    p: 3,
                    height: "100%",
                    borderTop: 4,
                    borderColor: "secondary.main",
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                  }}
                >
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Verified sx={{ color: "secondary.main" }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "primary.main" }}>
                      {item.title}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {item.description[lang]}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
