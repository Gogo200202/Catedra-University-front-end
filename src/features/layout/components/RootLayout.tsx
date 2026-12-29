import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import { TopBar } from "./TopBar.tsx";
import { Header } from "./Header.tsx";
import { NavBar } from "./NavBar.tsx";
import { Footer } from "./Footer.tsx";
import { UserProvider } from "../../../context/UserProvider.tsx";

function PageFallback() {
  return (
    <Stack sx={{ py: 12, alignItems: "center" }}>
      <CircularProgress color="primary" aria-label="Loading…" />
    </Stack>
  );
}

export function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <UserProvider>
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Box
          component="a"
          href="#main-content"
          sx={{
            position: "absolute",
            left: -9999,
            top: 0,
            zIndex: 2000,
            px: 2,
            py: 1,
            bgcolor: "background.paper",
            color: "primary.main",
            fontWeight: 700,
            "&:focus": { left: 8, top: 8 },
          }}
        >
          Skip to main content
        </Box>
        <TopBar />
        <Header />
        <NavBar />
        <Box component="main" id="main-content" sx={{ flexGrow: 1 }}>
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </Box>
        <Footer />
      </Box>
    </UserProvider>
  );
}
