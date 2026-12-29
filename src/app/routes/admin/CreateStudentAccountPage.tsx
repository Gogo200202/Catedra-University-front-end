import { useEffect, useMemo, useState } from "react";
import { isAxiosError } from "axios";
import Alert from "@mui/material/Alert";
import Container from "@mui/material/Container";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { useForm } from "react-hook-form";
import { AdminFormShell } from "../../../features/admin/components/AdminFormShell.tsx";
import { createAccount } from "../../../api/authApi.ts";
import { fetchEducation, getEducationStudyName } from "../../../api/educationApi.ts";
import type { EducationDocument } from "../../../api/educationApi.ts";
import { useUser } from "../../../context/useUser.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

type DegreeLevel = "Bachelor" | "Master" | "Doctorate";

interface StudentAccountValues {
  name: string;
  facultyNumber: string;
  email: string;
  degree: DegreeLevel | "";
  major: string;
  password: string;
}

export function CreateStudentAccountPage({ embedded = false }: { embedded?: boolean }) {
  const { t, lang } = useLanguage();
  const { user } = useUser();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [education, setEducation] = useState<EducationDocument | null>(null);
  const [educationLoading, setEducationLoading] = useState(true);
  const [educationLoadFailed, setEducationLoadFailed] = useState(false);
  const { register, handleSubmit, reset, watch, setValue, formState: { isSubmitting, errors: formErrors } } = useForm<StudentAccountValues>({
    defaultValues: { name: "", facultyNumber: "", email: "", degree: "", major: "", password: "" },
  });

  const selectedDegree = watch("degree");

  useEffect(() => {
    let cancelled = false;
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

  useEffect(() => {
    setValue("major", "", { shouldValidate: false });
  }, [selectedDegree, setValue]);

  const majorOptions = useMemo(() => {
    if (!selectedDegree || !education) return [];
    return Object.entries(education[selectedDegree]?.degree ?? {});
  }, [education, selectedDegree]);

  if (user?.role !== "admin") {
    return <Container sx={{ py: 8 }}><Alert severity="warning">{t("admin.adminOnly")}</Alert></Container>;
  }

  return (
    <AdminFormShell
      titleKey="admin.createStudent"
      subtitleKey="admin.studentSubtitle"
      submitLabel={t("admin.createStudent")}
      submitDisabled={isSubmitting}
      embedded={embedded}
      onSubmit={handleSubmit(async (values) => {
        setSuccess(false);
        setError(null);
        if (!user?.jwt) {
          setError(t("account.loginRequired"));
          return;
        }
        try {
          await createAccount(user.jwt, {
            name: values.name.trim(),
            facultyNumber: values.facultyNumber.trim(),
            email: values.email.trim(),
            degree: values.degree,
            major: values.major,
            password: values.password,
            role: "student",
          });
          reset();
          setSuccess(true);
        } catch (err) {
          const apiMessage = isAxiosError(err)
            ? (err.response?.data as { error?: string } | undefined)?.error
            : undefined;
          setError(apiMessage || t("admin.studentCreateError"));
        }
      })}
    >
      {success && <Alert severity="success" role="status" onClose={() => setSuccess(false)}>{t("admin.studentCreated")}</Alert>}
      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}
      <TextField
        label={t("auth.fullName")}
        fullWidth
        required
        autoComplete="name"
        error={Boolean(formErrors.name)}
        {...register("name", { required: true })}
      />
      <TextField
        label={t("auth.facultyNumber")}
        fullWidth
        required
        autoComplete="off"
        error={Boolean(formErrors.facultyNumber)}
        slotProps={{ htmlInput: { spellCheck: false } }}
        {...register("facultyNumber", { required: true })}
      />
      <TextField
        label={t("auth.email")}
        type="email"
        fullWidth
        required
        autoComplete="email"
        error={Boolean(formErrors.email)}
        helperText={formErrors.email ? t("auth.emailInvalid") : undefined}
        slotProps={{ htmlInput: { spellCheck: false } }}
        {...register("email", {
          required: true,
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "invalid" },
        })}
      />
      <TextField
        select
        label={t("education.degreeLabel")}
        fullWidth
        required
        error={Boolean(formErrors.degree)}
        {...register("degree", { required: true })}
      >
        <MenuItem value="Bachelor">{t("admin.degreeBachelor")}</MenuItem>
        <MenuItem value="Master">{t("admin.degreeMaster")}</MenuItem>
        <MenuItem value="Doctorate">{t("admin.degreeDoctorate")}</MenuItem>
      </TextField>
      <TextField
        select
        label={t("admin.field.major")}
        fullWidth
        required
        disabled={!selectedDegree || educationLoading}
        error={Boolean(formErrors.major) || educationLoadFailed}
        helperText={
          educationLoadFailed
            ? t("education.loadError")
            : !selectedDegree
              ? t("admin.selectDegreeFirst")
              : undefined
        }
        {...register("major", { required: true })}
      >
        {majorOptions.map(([majorKey, study]) => (
          <MenuItem key={majorKey} value={majorKey}>
            {getEducationStudyName(study, majorKey, lang)}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label={t("auth.password")}
        type="password"
        fullWidth
        required
        autoComplete="new-password"
        error={Boolean(formErrors.password)}
        helperText={formErrors.password?.type === "minLength" ? t("auth.passwordMinLength") : undefined}
        {...register("password", { required: true, minLength: 8 })}
      />
    </AdminFormShell>
  );
}
