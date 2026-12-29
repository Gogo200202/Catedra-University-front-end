import { useState } from "react";
import { isAxiosError } from "axios";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { AdminFormShell } from "../../../features/admin/components/AdminFormShell.tsx";
import { useLanguage } from "../../../i18n/useLanguage.ts";
import { useUser } from "../../../context/useUser.ts";
import { DEFAULT_PHOTO_URL } from "../../../context/UserContext.ts";
import { updateCurrentUser } from "../../../api/authApi.ts";

interface AccountFormValues {
  name: string;
  email: string;
  photoUrl: string;
  password: string;
}

interface AccountEditFormProps {
  embedded?: boolean;
}

export function AccountEditForm({ embedded = false }: AccountEditFormProps) {
  const { t } = useLanguage();
  const { user, updateUser } = useUser();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { isSubmitting, errors: formErrors } } = useForm<AccountFormValues>({
    values: user
      ? {
          name: user.name,
          email: user.email ?? "",
          photoUrl: user.photoUrl === DEFAULT_PHOTO_URL ? "" : (user.photoUrl ?? ""),
          password: "",
        }
      : undefined,
  });

  if (!user) return null;

  return (
    <AdminFormShell
      titleKey="auth.accountDetails"
      subtitleKey="account.pageSubtitle"
      submitLabel={t("account.save")}
      submitDisabled={isSubmitting}
      embedded={embedded}
      onSubmit={handleSubmit(async (values) => {
        setError(null);
        setSaved(false);
        try {
          const payload: { name: string; email?: string; photoUrl?: string; password?: string } = {
            name: values.name,
          };
          if (user.email || user.role === "student") payload.email = values.email.trim();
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
        } catch (err) {
          const apiMessage = isAxiosError(err)
            ? (err.response?.data as { error?: string } | undefined)?.error
            : undefined;
          setError(apiMessage || t("account.updateError"));
        }
      })}
    >
      {saved && (
        <Alert
          severity="success"
          role="status"
          onClose={() => setSaved(false)}
          action={
            <Button component={Link} to="/account" size="small" color="inherit">
              {t("account.backToDetails")}
            </Button>
          }
        >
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
      {user.facultyNumber && (
        <TextField label={t("auth.facultyNumber")} value={user.facultyNumber} fullWidth disabled />
      )}
      {(user.email || user.role === "student") ? (
        <TextField
          label={t("auth.email")}
          type="email"
          fullWidth
          required={user.role === "student"}
          autoComplete="email"
          error={Boolean(formErrors.email)}
          helperText={formErrors.email ? t("auth.emailInvalid") : undefined}
          slotProps={{ htmlInput: { spellCheck: false } }}
          {...register("email", {
            required: user.role === "student",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "invalid" },
          })}
        />
      ) : null}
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
        helperText={typeof formErrors.password?.message === "string" ? formErrors.password.message : t("account.passwordHint")}
        error={Boolean(formErrors.password)}
        {...register("password", {
          validate: (value) => !value || value.length >= 8 || t("auth.passwordMinLength"),
        })}
      />
    </AdminFormShell>
  );
}
