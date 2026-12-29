import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForward from "@mui/icons-material/ArrowForward";
import CalendarMonth from "@mui/icons-material/CalendarMonth";
import PersonAdd from "@mui/icons-material/PersonAdd";
import School from "@mui/icons-material/School";
import { Link } from "react-router";
import { PageHero } from "../../../features/layout/components/PageHero.tsx";
import { useLanguage } from "../../../i18n/useLanguage.ts";
import { useUser } from "../../../context/useUser.ts";

const actions = [
  {
    labelKey: "admin.createTeacher",
    path: "/admin/professor/create",
    icon: PersonAdd,
    color: "#0d3b66",
    adminOnly: true,
  },
  {
    labelKey: "admin.createStudent",
    path: "/admin/students/create",
    icon: School,
    color: "#00695c",
    adminOnly: true,
  },
  {
    labelKey: "admin.createEvent",
    path: "/admin/events/create",
    icon: CalendarMonth,
    color: "#6a1b9a",
    adminOnly: true,
  },
] as const;

export function AdminPanelPage() {
  const { t } = useLanguage();
  const { user } = useUser();

  return (
    <Box>
      <PageHero titleKey="admin.panelTitle" subtitleKey="admin.panelSubtitle" />
      <Container sx={{ py: 6 }}>
        {user?.role !== "admin" && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {t("admin.adminOnly")}
          </Alert>
        )}
        <Grid container spacing={3}>
          {actions.map(({ labelKey, path, icon: Icon, color, adminOnly }) => {
            if (adminOnly && user?.role !== "admin") return null;
            return (
              <Grid key={path} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card elevation={1} sx={{ height: "100%", borderTop: 4, borderColor: color }}>
                  <CardActionArea component={Link} to={path} sx={{ height: "100%" }}>
                    <CardContent>
                      <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
                        <Box
                          sx={{
                            width: 52,
                            height: 52,
                            borderRadius: 999,
                            display: "grid",
                            placeItems: "center",
                            bgcolor: color,
                            color: "common.white",
                          }}
                        >
                          <Icon />
                        </Box>
                        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, color: "primary.main" }}>
                          {t(labelKey)}
                        </Typography>
                        <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", color: "secondary.main" }}>
                          <ArrowForward sx={{ fontSize: 18 }} />
                        </Stack>
                      </Stack>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
