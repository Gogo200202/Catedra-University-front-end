import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { PageHero } from "../../../features/layout/components/PageHero.tsx";
import { StudentOverview } from "../../../features/student/components/StudentOverview.tsx";
import { AccountEditForm } from "../../../features/auth/components/AccountEditForm.tsx";
import { useLanguage } from "../../../i18n/useLanguage.ts";
import { useUser } from "../../../context/useUser.ts";
import { ProfessorFormPage } from "../../../features/admin/components/ProfessorFormPage.tsx";

export function AccountPage() {
  const { t } = useLanguage();
  const { user } = useUser();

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

  if (user.role === "student") {
    return (
      <Box>
        <PageHero titleKey="student.dashboardTitle" subtitleKey="student.dashboardSubtitle" />
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <StudentOverview />
        </Container>
      </Box>
    );
  }

  return <AccountEditForm />;
}
