import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import { useForm } from "react-hook-form";
import { PageHero } from "../../../features/layout/components/PageHero.tsx";
import { AdminFormShell } from "../../../features/admin/components/AdminFormShell.tsx";
import { useLanguage } from "../../../i18n/useLanguage.ts";
import { useUser } from "../../../context/useUser.ts";
import { DEFAULT_PHOTO_URL } from "../../../context/UserContext.ts";
import { updateCurrentUser } from "../../../api/authApi.ts";
import { ProfessorFormPage } from "../../../features/admin/components/ProfessorFormPage.tsx";

interface AccountFormValues {
  name: string;
  email: string;
  photoUrl: string;
  password: string;
}

export function AccountPage() {
  const { t } = useLanguage();
  const { user, updateUser } = useUser();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit } = useForm<AccountFormValues>({
    values: user
      ? {
          name: user.name,
          email: user.email ?? "",
          photoUrl: user.photoUrl ?? "",
          password: "",
        }
      : undefined,
  });

  if (!user) {
    return (
      <Box>
        <PageHero titleKey="auth.accountDetails" subtitleKey="account.pageSubtitle" />
        <Container sx={{ py: 6 }}>
          <Alert severity="warning" sx={{ maxWidth: 720, mx: "auto" }}>
            {t("account.loginRequired")}
          </Alert>
        </Container>
      </Box>
    );
  }

  if (user.role === "teacher") {
    return (
      <Box>
        <PageHero titleKey="auth.accountDetails" subtitleKey="account.pageSubtitle" />
        <Container sx={{ py: 6 }}>
          <ProfessorFormPage
            mode="edit"
            embedded
            professorId={user.professorId ?? user.id}
            returnTo="/account"
          />
        </Container>
      </Box>
    );
  }

  return (
    <AdminFormShell
      titleKey="auth.accountDetails"
      subtitleKey="account.pageSubtitle"
      submitLabel={t("account.save")}
      onSubmit={handleSubmit(async (values) => {
        setError(null);
        setSaved(false);
        try {
          const payload: { name: string; email?: string; photoUrl?: string; password?: string } = {
            name: values.name,
          };
          if (user.email) payload.email = values.email.trim();
          if (values.photoUrl.trim()) {
            payload.photoUrl = values.photoUrl.trim();
          }
          if (values.password) {
            payload.password = values.password;
          }
          const res = await updateCurrentUser(user.jwt, payload);
          updateUser({
            name: res.name,
            email: res.email,
            photoUrl: res.photoUrl ?? DEFAULT_PHOTO_URL,
          });
          setSaved(true);
        } catch {
          setError(t("account.updateError"));
        }
      })}
    >
      {saved && (
        <Alert severity="success" role="status" onClose={() => setSaved(false)}>
          {t("account.saved")}
        </Alert>
      )}
      {error && (
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      <TextField
        label={t("auth.fullName")}
        fullWidth
        required
        autoComplete="name"
        {...register("name", { required: true })}
      />
      {user.email ? (
        <TextField
          label={t("auth.email")}
          type="email"
          fullWidth
          required
          autoComplete="email"
          slotProps={{ htmlInput: { spellCheck: false } }}
          {...register("email", { required: true })}
        />
      ) : (
        <TextField label={t("auth.facultyNumber")} value={user.facultyNumber ?? ""} fullWidth disabled />
      )}
      <TextField
        label={t("account.photoUrl")}
        fullWidth
        autoComplete="off"
        slotProps={{ htmlInput: { spellCheck: false } }}
        {...register("photoUrl")}
      />
      <TextField
        label={t("account.newPassword")}
        type="password"
        fullWidth
        autoComplete="new-password"
        helperText={t("account.passwordHint")}
        {...register("password")}
      />
    </AdminFormShell>
  );
}
