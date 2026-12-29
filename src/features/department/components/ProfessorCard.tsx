import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import MailOutlined from "@mui/icons-material/MailOutlined";
import Room from "@mui/icons-material/Room";
import { Link } from "react-router";
import type { BilingualText, Professor } from "../../../api/professorsApi.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

const avatarColors = ["#0d3b66", "#283593", "#00695c", "#6a1b9a", "#ad1457", "#ef6c00"];

function localized(value: BilingualText | undefined, lang: "bg" | "en"): string {
  return value?.[lang] || value?.en || value?.bg || "";
}

function professorName(professor: Professor, lang: "bg" | "en"): string {
  const basic = professor.Basic_Information;
  return [basic?.firstName, basic?.middleName, basic?.lastName]
    .map((part) => localized(part, lang))
    .filter(Boolean)
    .join(" ");
}

export function ProfessorCard({ professor, index }: { professor: Professor; index: number }) {
  const { t, lang } = useLanguage();
  const basic = professor.Basic_Information;
  const interests = (professor.Education?.researchInterests ?? [])
    .map((interest) => localized(interest, lang))
    .filter(Boolean);
  const name = professorName(professor, lang);
  const photo = localized(basic?.photo, lang);
  const email = professor.Contact_Information?.emails?.[0] ?? "";
  const office = localized(basic?.officeNumber, lang) || localized(basic?.officeAddress, lang);
  const academicPosition = localized(basic?.academicPosition, lang);
  const administrativeFunction = localized(basic?.administrativeFunction, lang);

  return (
    <Box
      component={Link}
      to={`/teachers/${professor._id}`}
      sx={{ display: "block", textDecoration: "none", color: "inherit" }}
    >
      <Paper
        elevation={1}
        sx={{
          p: 3,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
          height: "100%",
          borderTop: 4,
          borderColor: "primary.main",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
        }}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Avatar
            src={photo || undefined}
            alt={name}
            slotProps={{ img: { width: 52, height: 52 } }}
            sx={{ bgcolor: avatarColors[index % avatarColors.length], width: 52, height: 52 }}
          >
            {name
              .split(/\s+/)
              .filter(Boolean)
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "primary.main" }}>
              {name || "—"}
            </Typography>
            {academicPosition && (
              <Chip label={academicPosition} size="small" color="secondary" variant="outlined" />
            )}
          </Box>
        </Stack>

        {administrativeFunction && (
          <Chip label={administrativeFunction} size="small" color="secondary" />
        )}

        <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap", rowGap: 0.75, columnGap: 0.75 }}>
          {interests.map((interest, interestIndex) => (
            <Chip key={`${interest}-${interestIndex}`} label={interest} size="small" variant="outlined" />
          ))}
        </Stack>

        <Box sx={{ mt: "auto" }}>
          {office && (
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", mt: 1 }}>
              <Room fontSize="small" sx={{ color: "text.disabled" }} />
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {t("footer.contactTitle")} — {office}
              </Typography>
            </Stack>
          )}
          {email && (
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", mt: 0.5 }}>
              <MailOutlined fontSize="small" sx={{ color: "text.disabled" }} />
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {email}
              </Typography>
            </Stack>
          )}
        </Box>
      </Paper>
    </Box>
  );
}
