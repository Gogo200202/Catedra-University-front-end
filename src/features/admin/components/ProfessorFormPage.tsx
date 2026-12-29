import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import { useNavigate, useParams } from "react-router";
import { AdminFormShell } from "./AdminFormShell.tsx";
import { emptyProfessor, mergeDefaults, setAtPath } from "./professorFormUtils.ts";
import type { PathPart } from "./professorFormUtils.ts";
import { ProfessorFormSections } from "./ProfessorFormSections.tsx";
import {
  createProfessor,
  fetchProfessor,
  updateProfessor,
} from "../../../api/professorsApi.ts";
import type { Professor, ProfessorPayload } from "../../../api/professorsApi.ts";
import { useUser } from "../../../context/useUser.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

export function ProfessorFormPage({
  mode,
  embedded = false,
  professorId,
  returnTo,
}: {
  mode: "create" | "edit";
  embedded?: boolean;
  professorId?: string;
  returnTo?: string;
}) {
  const { t, lang } = useLanguage();
  const { user, updateUser } = useUser();
  const { id: routeId } = useParams();
  const id = professorId ?? routeId;
  const navigate = useNavigate();
  const [values, setValues] = useState<ProfessorPayload>(() => emptyProfessor());
  const pendingValues = useRef(values);
  const [structureRevision, setStructureRevision] = useState(0);
  const accountEmail = useRef("");
  const accountPassword = useRef("");
  const [loading, setLoading] = useState(mode === "edit");
  const [loaded, setLoaded] = useState(mode === "create");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode !== "edit") return;
    if (!id) {
      setError(t("teachers.notFound"));
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoaded(false);
    let cancelled = false;
    fetchProfessor(id)
      .then((professor) => {
        if (!cancelled) {
          const merged = mergeDefaults(emptyProfessor(), professor) as ProfessorPayload;
          pendingValues.current = merged;
          setValues(merged);
          setLoaded(true);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) setError(t("teachers.notFound"));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, mode, t]);

  const update = (path: PathPart[], value: unknown) => {
    const next = setAtPath(pendingValues.current, path, value);
    pendingValues.current = next;
    setValues(next);
    setStructureRevision((revision) => revision + 1);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user?.jwt) {
      setError(t("account.loginRequired"));
      return;
    }
    if (mode === "edit" && !id) {
      setError(t("teachers.notFound"));
      return;
    }
    const draft = pendingValues.current;
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      let result: Professor;
      if (mode === "create") {
        const payload = structuredClone(draft);
        const currentEmails = payload.Contact_Information?.emails ?? [];
        payload.Contact_Information = {
          ...payload.Contact_Information,
          emails: [...new Set([...currentEmails, accountEmail.current.trim()])],
        };
        result = await createProfessor(user.jwt, {
          ...payload,
          professorLoginAccount: {
            email: accountEmail.current.trim(),
            password: accountPassword.current,
          },
        });
      } else {
        result = await updateProfessor(user.jwt, id!, draft);
        const basic = result.Basic_Information;
        const updatedName = [basic?.firstName, basic?.middleName, basic?.lastName]
          .map((part) => part?.[lang] || part?.en || part?.bg || "")
          .filter(Boolean)
          .join(" ");
        const updatedPhoto = basic?.photo?.[lang] || basic?.photo?.en || basic?.photo?.bg;
        updateUser({
          ...(updatedName ? { name: updatedName } : {}),
          ...(updatedPhoto ? { photoUrl: updatedPhoto } : {}),
        });
      }
      if (returnTo) setSaved(true);
      else navigate(`/teachers/${result._id}`);
    } catch {
      setError(mode === "create" ? t("admin.createTeacherError") : t("admin.updateTeacherError"));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Stack sx={{ py: 10, alignItems: "center" }}><CircularProgress color="primary" aria-label="Loading…" /></Stack>;
  }

  if (mode === "edit" && error && !loaded) {
    return <Container sx={{ py: 8 }}><Alert severity="error">{error}</Alert></Container>;
  }

  if (mode === "create" && user?.role !== "admin") {
    return <Container sx={{ py: 8 }}><Alert severity="warning">{t("admin.adminOnly")}</Alert></Container>;
  }

  return (
    <AdminFormShell
      key={structureRevision}
      titleKey={mode === "create" ? "admin.createTeacher" : "admin.editTeacher"}
      subtitleKey="admin.teacherSubtitle"
      submitLabel={mode === "create" ? t("admin.submit") : t("account.save")}
      onSubmit={submit}
      submitDisabled={saving}
      embedded={embedded}
    >
      {saved && <Alert severity="success" role="status">{t("account.saved")}</Alert>}
      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}
      {saving && <Alert severity="info" role="status">{t("common.saving")}</Alert>}

      <ProfessorFormSections
        mode={mode}
        values={values}
        pendingValues={pendingValues}
        update={update}
        accountEmail={accountEmail}
        accountPassword={accountPassword}
      />
    </AdminFormShell>
  );
}
