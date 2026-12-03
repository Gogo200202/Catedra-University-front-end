import type { FormEventHandler, ReactNode } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { PageHero } from "../../layout/components/PageHero.tsx";
import type { TranslationKey } from "../../../i18n/translations.ts";

interface AdminFormShellProps {
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  submitLabel: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  submitDisabled?: boolean;
  embedded?: boolean;
  children: ReactNode;
}

export function AdminFormShell({
  titleKey,
  subtitleKey,
  submitLabel,
  onSubmit,
  submitDisabled = false,
  embedded = false,
  children,
}: AdminFormShellProps) {
  const form = (
    <Paper
      elevation={1}
      component="form"
      noValidate
      onSubmit={onSubmit}
      sx={{ p: { xs: 3, md: 5 }, maxWidth: embedded ? "none" : 720, mx: embedded ? 0 : "auto" }}
    >
      <Stack spacing={3}>
        {children}
        <Button
          type="submit"
          disabled={submitDisabled}
          variant="contained"
          color="secondary"
          size="large"
          sx={{ alignSelf: "flex-start" }}
        >
          {submitLabel}
        </Button>
      </Stack>
    </Paper>
  );

  if (embedded) return form;

  return (
    <Box>
      <PageHero titleKey={titleKey} subtitleKey={subtitleKey} />
      <Container sx={{ py: 6 }}>{form}</Container>
    </Box>
  );
}
