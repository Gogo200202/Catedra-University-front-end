import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBack from "@mui/icons-material/ArrowBack";
import { Link, useNavigate, useParams } from "react-router";
import { deleteProfessor, fetchProfessor } from "../../../api/professorsApi.ts";
import type { Professor } from "../../../api/professorsApi.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";
import { useUser } from "../../../context/useUser.ts";
import { TeacherProfileHeader } from "./teacherDetail/TeacherProfileHeader.tsx";
import { TeacherProfileSections } from "./teacherDetail/TeacherProfileSections.tsx";
import {
  exportProfessorPdf,
  localized,
  professorInitials,
  professorName,
} from "./teacherDetail/teacherProfileUtils.ts";

export function TeacherDetailPage() {
  const { t, lang } = useLanguage();
  const { user } = useUser();
  const { id } = useParams();
  const navigate = useNavigate();
  const printRef = useRef<HTMLDivElement>(null);
  const [professor, setProfessor] = useState<Professor | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [deleteError, setDeleteError] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setFailed(true);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setFailed(false);
    setProfessor(null);
    fetchProfessor(id)
      .then((data) => {
        if (!cancelled) setProfessor(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <Stack sx={{ py: 10, alignItems: "center" }}>
        <CircularProgress color="primary" />
      </Stack>
    );
  }

  if (failed || !professor) {
    return (
      <Container sx={{ py: 10 }}>
        <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, color: "primary.main" }}>
            {t("teachers.notFound")}
          </Typography>
          <Box
            component={Link}
            to="/teachers"
            sx={{ display: "inline-flex", alignItems: "center", gap: 1, color: "secondary.main", fontWeight: 700, textDecoration: "none" }}
          >
            <ArrowBack fontSize="small" />
            {t("teachers.backToList")}
          </Box>
        </Stack>
      </Container>
    );
  }

  const name = professorName(professor, lang);
  const initials = professorInitials(name);
  const photo = localized(professor.Basic_Information?.photo, lang);

  const handleExportPdf = async () => {
    if (!printRef.current) return;
    await exportProfessorPdf(printRef.current, professor._id);
  };

  const handleDelete = async () => {
    if (!id || !user?.jwt || !window.confirm(t("teachers.confirmDelete"))) return;
    setDeleting(true);
    setDeleteError(false);
    try {
      await deleteProfessor(user.jwt, id);
      navigate("/teachers", { replace: true });
    } catch {
      setDeleteError(true);
      setDeleting(false);
    }
  };

  return (
    <Box ref={printRef}>
      <TeacherProfileHeader
        professor={professor}
        name={name}
        initials={initials}
        photo={photo}
        canEdit={user?.role === "admin" && Boolean(user.jwt)}
        deleting={deleting}
        onExport={() => void handleExportPdf()}
        onEdit={() => navigate(`/admin/teachers/edit/${professor._id}`)}
        onDelete={() => void handleDelete()}
      />
      <TeacherProfileSections professor={professor} deleteError={deleteError} />
    </Box>
  );
}
