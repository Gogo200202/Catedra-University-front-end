import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
import LocationCity from "@mui/icons-material/LocationCity";
import MailOutlined from "@mui/icons-material/MailOutlined";
import PictureAsPdf from "@mui/icons-material/PictureAsPdf";
import type { Professor } from "../../../../api/professorsApi.ts";
import { useLanguage } from "../../../../i18n/useLanguage.ts";
import { localized } from "./teacherProfileUtils.ts";

interface TeacherProfileHeaderProps {
  professor: Professor;
  name: string;
  initials: string;
  photo: string;
  canEdit: boolean;
  deleting: boolean;
  onExport: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function TeacherProfileHeader({
  professor,
  name,
  initials,
  photo,
  canEdit,
  deleting,
  onExport,
  onEdit,
  onDelete,
}: TeacherProfileHeaderProps) {
  const { t, lang } = useLanguage();
  const basic = professor.Basic_Information ?? {};
  const contact = professor.Contact_Information ?? {};

  return (
    <Box sx={{ background: "linear-gradient(135deg, #0d3b66 0%, #1e5f9e 60%, #3f8fd2 100%)", py: { xs: 5, md: 6 } }}>
      <Container>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2.5}
          sx={{ alignItems: { xs: "flex-start", md: "center" }, justifyContent: "space-between", flexWrap: "wrap" }}
        >
          <Stack direction="row" spacing={2.5} sx={{ alignItems: "center", flexWrap: "wrap" }}>
            <Avatar
              src={photo || undefined}
              alt={name}
              slotProps={{ img: { width: 88, height: 88 } }}
              sx={{ width: 88, height: 88, fontSize: 30, bgcolor: "#0d3b66" }}
            >
              {initials}
            </Avatar>
            <Box>
              <Stack direction="row" spacing={1} sx={{ mb: 0.75, flexWrap: "wrap", rowGap: 1 }}>
                {localized(basic.academicPosition, lang) && (
                  <Chip
                    label={localized(basic.academicPosition, lang)}
                    size="small"
                    sx={{ bgcolor: "rgba(255,255,255,0.16)", color: "common.white", fontWeight: 700 }}
                  />
                )}
                {localized(basic.administrativeFunction, lang) && (
                  <Chip
                    label={localized(basic.administrativeFunction, lang)}
                    size="small"
                    sx={{ bgcolor: "rgba(255,255,255,0.16)", color: "common.white" }}
                  />
                )}
              </Stack>
              <Typography variant="h4" component="h1" sx={{ color: "common.white", fontWeight: 700 }}>
                {name || "—"}
              </Typography>
              <Stack direction="row" spacing={2.5} sx={{ mt: 0.75, flexWrap: "wrap", rowGap: 0.5 }}>
                {localized(basic.officeNumber, lang) && (
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                    <LocationCity sx={{ fontSize: 17, color: "rgba(255,255,255,0.85)" }} />
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)" }}>
                      {localized(basic.officeNumber, lang)}
                    </Typography>
                  </Stack>
                )}
                {(contact.emails ?? []).map((email) => (
                  <Stack key={email} direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                    <MailOutlined sx={{ fontSize: 17, color: "rgba(255,255,255,0.85)" }} />
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)" }}>
                      {email}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1}>
            <Button
              data-html2canvas-ignore=""
              variant="contained"
              color="secondary"
              size="small"
              startIcon={<PictureAsPdf />}
              onClick={onExport}
            >
              {t("teachers.exportPdf")}
            </Button>
            {canEdit && (
              <>
                <Button
                  data-html2canvas-ignore=""
                  variant="contained"
                  size="small"
                  startIcon={<EditOutlined />}
                  onClick={onEdit}
                >
                  {t("admin.editTeacher")}
                </Button>
                <Button
                  data-html2canvas-ignore=""
                  variant="contained"
                  color="error"
                  size="small"
                  startIcon={<DeleteOutlined />}
                  disabled={deleting}
                  onClick={onDelete}
                >
                  {t("teachers.delete")}
                </Button>
              </>
            )}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
