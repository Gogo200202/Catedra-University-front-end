import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccountBalance from "@mui/icons-material/AccountBalance";
import Search from "@mui/icons-material/Search";
import { Link } from "react-router";
import { useLanguage } from "../../../i18n/useLanguage.ts";

export function Header() {
  const { t } = useLanguage();

  return (
    <Box sx={{ bgcolor: "background.paper", py: 3 }}>
      <Container sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Avatar
          variant="square"
          sx={{ width: 64, height: 64, bgcolor: "primary.main", borderRadius: 1 }}
        >
          <AccountBalance sx={{ fontSize: 40 }} />
        </Avatar>

        <Stack sx={{ flexGrow: 1 }}>
          <Typography
            variant="overline"
            sx={{ color: "text.secondary", lineHeight: 1.2 }}
          >
            {t("header.university")}
          </Typography>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{
              fontWeight: 700,
              color: "primary.main",
              textDecoration: "none",
              lineHeight: 1.2,
            }}
          >
            {t("header.department")}
          </Typography>
        </Stack>

        <Paper
          elevation={0}
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            px: 1.5,
            py: 0.5,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 999,
          }}
        >
          <InputBase
            placeholder={t("header.search")}
            inputProps={{ "aria-label": t("header.search"), name: "search" }}
            sx={{ width: 180, fontSize: 14 }}
          />
          <IconButton size="small" aria-label={t("header.search")}>
            <Search />
          </IconButton>
        </Paper>
      </Container>
    </Box>
  );
}
