import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import ArrowBack from "@mui/icons-material/ArrowBack";
import { Link, Navigate } from "react-router";
import { PageHero } from "../../../features/layout/components/PageHero.tsx";
import { AccountEditForm } from "../../../features/auth/components/AccountEditForm.tsx";
import { ProfessorFormPage } from "../../../features/admin/components/ProfessorFormPage.tsx";
import { useLanguage } from "../../../i18n/useLanguage.ts";
import { useUser } from "../../../context/useUser.ts";

export function EditAccountPage() {
  const { t } = useLanguage();
  const { user } = useUser();

  if (!user) {
    return (
      <Box>
        <PageHero titleKey="account.editProfileTitle" subtitleKey="account.pageSubtitle" />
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

  if (user.role !== "student") {
    return <Navigate to="/account" replace />;
  }

  return (
    <Box>
      <PageHero titleKey="account.editProfileTitle" subtitleKey="account.pageSubtitle" />
      <Container maxWidth="sm" sx={{ py: { xs: 4, md: 6 } }}>
        <Stack spacing={3}>
          <Box>
            <Button component={Link} to="/account" variant="text" startIcon={<ArrowBack />}>
              {t("account.backToDetails")}
            </Button>
          </Box>
          <AccountEditForm embedded />
        </Stack>
      </Container>
    </Box>
  );
}
