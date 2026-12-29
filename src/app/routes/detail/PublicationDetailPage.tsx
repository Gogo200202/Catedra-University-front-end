import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import MuiLink from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowBack from "@mui/icons-material/ArrowBack";
import MenuBookOutlined from "@mui/icons-material/MenuBookOutlined";
import { Link, useParams } from "react-router";
import { fetchPublication } from "../../../api/researchApi.ts";
import type { Publication } from "../../../api/researchApi.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

export function PublicationDetailPage() {
  const { t, lang } = useLanguage();
  const { id } = useParams();
  const [publication, setPublication] = useState<Publication | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setFailed(true);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setFailed(false);
    setPublication(null);
    fetchPublication(id)
      .then((data) => {
        if (!cancelled) setPublication(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <Stack sx={{ py: 10, alignItems: "center" }}>
        <CircularProgress color="primary" />
      </Stack>
    );
  }

  if (failed || !publication) {
    return (
      <Container sx={{ py: 10 }}>
        <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, color: "primary.main" }}>
            {t("publications.notFound")}
          </Typography>
          <Box
            component={Link}
            to="/research/publications"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              color: "secondary.main",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            <ArrowBack fontSize="small" />
            {t("publications.backToList")}
          </Box>
        </Stack>
      </Container>
    );
  }

  const paragraphs = publication.content?.[lang] ?? [];
  const publicationDetails = [
    publication.publicationType,
    publication.volume && `${t("research.volume")} ${publication.volume}`,
    publication.issue && `${t("research.issue")} ${publication.issue}`,
    publication.pages && `${t("research.pages")} ${publication.pages}`,
  ].filter(Boolean);

  return (
    <Box>
      <Box
        sx={{
          background: "linear-gradient(135deg, #0d3b66 0%, #1e5f9e 60%, #3f8fd2 100%)",
          py: { xs: 5, md: 6 },
        }}
      >
        <Container>
          <Stack spacing={1.5}>
            <Chip
              label={publication.year}
              size="small"
              sx={{ alignSelf: "flex-start", bgcolor: "rgba(255,255,255,0.16)", color: "common.white", fontWeight: 700 }}
            />
            <Typography variant="h4" component="h1" sx={{ color: "common.white", fontWeight: 700 }}>
              {publication.title}
            </Typography>
            <Typography variant="subtitle2" sx={{ color: "rgba(255,255,255,0.92)" }}>
              {publication.authors.join(", ")}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <MenuBookOutlined sx={{ fontSize: 18, color: "rgba(255,255,255,0.85)" }} />
              <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.85)", fontStyle: "italic" }}>
                {publication.venue}
              </Typography>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container sx={{ py: 5, maxWidth: 820 }}>
        <Paper elevation={1} sx={{ p: { xs: 2.5, md: 4 } }}>
          <Stack spacing={2}>
            {publicationDetails.length > 0 && (
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {publicationDetails.join(" · ")}
              </Typography>
            )}
            {paragraphs.map((paragraph, index) => (
              <Typography key={`${index}-${paragraph.slice(0, 24)}`} variant="body1" sx={{ color: "text.secondary" }}>
                {paragraph}
              </Typography>
            ))}
            {publication.doi && (
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {t("research.doi")}: {publication.doi}
              </Typography>
            )}
            {(publication.url || publication.pdfFile) && (
              <Stack direction="row" spacing={2}>
                {publication.url && (
                  <MuiLink href={publication.url} target="_blank" rel="noreferrer">
                    {t("research.openUrl")}
                  </MuiLink>
                )}
                {publication.pdfFile && (
                  <MuiLink href={publication.pdfFile} target="_blank" rel="noreferrer">
                    {t("research.pdf")}
                  </MuiLink>
                )}
              </Stack>
            )}
          </Stack>

          <Divider sx={{ my: 3.5 }} />

          <Box
            component={Link}
            to="/research/publications"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              color: "secondary.main",
              fontWeight: 700,
              textDecoration: "none",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            <ArrowBack fontSize="small" />
            {t("publications.backToList")}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
