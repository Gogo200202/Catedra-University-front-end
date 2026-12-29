import { useEffect, useMemo, useState } from "react";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Edit from "@mui/icons-material/Edit";
import School from "@mui/icons-material/School";
import { Link } from "react-router";
import { fetchCurrentUser } from "../../../api/authApi.ts";
import type { AuthResponse } from "../../../api/authApi.ts";
import { fetchEducation, getEducationStudyName, getStudySemesters } from "../../../api/educationApi.ts";
import type { EducationDocument } from "../../../api/educationApi.ts";
import { useUser } from "../../../context/useUser.ts";
import { DEFAULT_PHOTO_URL } from "../../../context/UserContext.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";
import type { TranslationKey } from "../../../i18n/translations.ts";

type DegreeKey = "Bachelor" | "Master" | "Doctorate";

const degreeLabelKeys: Record<DegreeKey, TranslationKey> = {
  Bachelor: "admin.degreeBachelor",
  Master: "admin.degreeMaster",
  Doctorate: "admin.degreeDoctorate",
};

const degreeRouteLevels: Record<DegreeKey, string> = {
  Bachelor: "bachelor",
  Master: "master",
  Doctorate: "doctoral",
};

function isDegreeKey(value: string | null | undefined): value is DegreeKey {
  return value === "Bachelor" || value === "Master" || value === "Doctorate";
}

export function StudentOverview() {
  const { t, lang } = useLanguage();
  const { user } = useUser();
  const [profile, setProfile] = useState<AuthResponse | null>(null);
  const [education, setEducation] = useState<EducationDocument | null>(null);
  const [educationLoading, setEducationLoading] = useState(true);
  const [educationLoadFailed, setEducationLoadFailed] = useState(false);

  useEffect(() => {
    if (!user?.jwt) return;
    let cancelled = false;
    fetchCurrentUser(user.jwt)
      .then((res) => {
        if (!cancelled) setProfile(res);
      })
      .catch(() => {
        // Fall back to the session user data already in context.
      });
    return () => {
      cancelled = true;
    };
  }, [user?.jwt, user?.name, user?.email, user?.photoUrl, user?.degree, user?.major]);

  useEffect(() => {
    let cancelled = false;
    setEducationLoading(true);
    fetchEducation()
      .then((data) => {
        if (cancelled) return;
        setEducation(data);
        setEducationLoadFailed(false);
      })
      .catch(() => {
        if (!cancelled) setEducationLoadFailed(true);
      })
      .finally(() => {
        if (!cancelled) setEducationLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const degree = profile ? profile.degree : user?.degree;
  const major = profile ? profile.major : user?.major;
  const name = profile?.name ?? user?.name ?? "";
  const facultyNumber = profile?.facultyNumber ?? user?.facultyNumber ?? null;
  const email = profile?.email ?? user?.email ?? null;
  const photoUrl = profile?.photoUrl ?? user?.photoUrl ?? null;

  const study = useMemo(() => {
    if (!education || !isDegreeKey(degree) || !major) return undefined;
    return education[degree]?.degree?.[major];
  }, [degree, major, education]);

  const totalCourses = useMemo(() => {
    return Object.values(getStudySemesters(study)).reduce(
      (sum, semester) => sum + (semester.classes?.length ?? 0),
      0,
    );
  }, [study]);

  const degreeLabel = isDegreeKey(degree) ? t(degreeLabelKeys[degree]) : (degree || "—");
  const localizedMajor = study && major ? getEducationStudyName(study, major, lang) : (major || "—");

  const infoRows: Array<[string, string]> = [
    [t("auth.fullName"), name],
    [t("auth.facultyNumber"), facultyNumber || t("student.notProvided")],
    [t("account.role"), t("roles.student")],
    [t("auth.email"), email || t("student.notProvided")],
    [t("education.degreeLabel"), degreeLabel],
    [t("admin.field.major"), localizedMajor],
  ];

  return (
    <Stack spacing={4}>
      <Paper elevation={1} sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2.5}
            sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5} sx={{ alignItems: { xs: "flex-start", sm: "center" } }}>
              <Avatar
                src={photoUrl && photoUrl !== DEFAULT_PHOTO_URL ? photoUrl : undefined}
                sx={{ width: 72, height: 72, bgcolor: "primary.main", fontSize: 28, fontWeight: 700 }}
              >
                {name
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                  {name}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 0.75, flexWrap: "wrap", rowGap: 1 }}>
                  <Chip size="small" color="primary" label={t("roles.student")} />
                  {facultyNumber && <Chip size="small" variant="outlined" label={`${t("auth.facultyNumber")}: ${facultyNumber}`} />}
                  {isDegreeKey(degree) && <Chip size="small" variant="outlined" color="secondary" label={degreeLabel} />}
                </Stack>
              </Box>
            </Stack>

            <Button component={Link} to="/account/edit" variant="contained" color="primary" startIcon={<Edit />}>
              {t("account.editProfileTitle")}
            </Button>
          </Stack>

          <Divider />

          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              {t("student.personalInfo")}
            </Typography>
            <Box
              component="dl"
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                columnGap: 4,
                rowGap: 2,
                m: 0,
              }}
            >
              {infoRows.map(([label, value]) => (
                <Box key={label} sx={{ borderBottom: "1px solid", borderColor: "divider", pb: 1.25 }}>
                  <Typography component="dt" variant="caption" sx={{ color: "text.secondary", display: "block" }}>
                    {label}
                  </Typography>
                  <Typography component="dd" variant="body1" sx={{ fontWeight: 600, m: 0, wordBreak: "break-word" }}>
                    {value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Stack>
      </Paper>

      <Box>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          {t("student.coursesTitle")}
        </Typography>

        {educationLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <CircularProgress />
          </Box>
        )}

        {!educationLoading && educationLoadFailed && (
          <Alert severity="warning">{t("education.loadError")}</Alert>
        )}

        {!educationLoading && !educationLoadFailed && (!degree || !major) && (
          <Alert severity="info">{t("student.noDegreeOrMajor")}</Alert>
        )}

        {!educationLoading && !educationLoadFailed && degree && major && !study && (
          <Alert severity="warning">{t("student.curriculumNotFound")}</Alert>
        )}

        {!educationLoading && !educationLoadFailed && study && isDegreeKey(degree) && major && (
          <Paper elevation={1} sx={{ p: 3 }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }}>
              <Box>
                <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
                  {localizedMajor}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {degreeLabel} · {totalCourses} {t("curricula.course").toLowerCase()}
                </Typography>
              </Box>
              <Button
                component={Link}
                to={`/education/${degreeRouteLevels[degree]}/${encodeURIComponent(major)}`}
                variant="outlined"
                color="primary"
                startIcon={<School />}
              >
                {t("student.viewProgramme")}
              </Button>
            </Stack>
          </Paper>
        )}
      </Box>
    </Stack>
  );
}
