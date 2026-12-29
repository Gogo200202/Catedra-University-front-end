import { Outlet } from "react-router";
import { useUser } from "../../../context/useUser.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

const alertStyle = {
  maxWidth: 960,
  margin: "48px auto",
  padding: "16px 20px",
  borderRadius: 8,
  border: "1px solid #e0a800",
  background: "#fff8e1",
  color: "#7a5d00",
} as const;

/** Route-level authorization for every `/admin/*` page. */
export function RequireAdmin() {
  const { user } = useUser();
  const { t } = useLanguage();

  if (!user) {
    return (
      <div role="alert" style={alertStyle}>
        {t("account.loginRequired")}
      </div>
    );
  }

  if (user.role !== "admin") {
    return (
      <div role="alert" style={alertStyle}>
        {t("admin.adminOnly")}
      </div>
    );
  }

  return <Outlet />;
}
