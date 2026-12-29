import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AppLanguageProvider } from "./i18n/AppLanguageProvider.tsx";
import { AppThemeProvider } from "./theme/AppThemeProvider.tsx";
import { ErrorBoundary } from "./app/ErrorBoundary.tsx";
import App from "./app/app.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <AppLanguageProvider>
        <AppThemeProvider>
          <App />
        </AppThemeProvider>
      </AppLanguageProvider>
    </ErrorBoundary>
  </StrictMode>,
);
