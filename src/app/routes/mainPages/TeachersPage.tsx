import { useEffect, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import InputAdornment from "@mui/material/InputAdornment";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import SearchIcon from "@mui/icons-material/Search";
import { PageHero } from "../../../features/layout/components/PageHero.tsx";
import { ProfessorCard } from "../../../features/department/components/ProfessorCard.tsx";
import { fetchProfessors } from "../../../api/professorsApi.ts";
import type { Professor } from "../../../api/professorsApi.ts";
import type { TranslationKey } from "../../../i18n/translations.ts";
import { dictionaries } from "../../../i18n/translations.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

const PAGE_SIZE = 10;
const positionKeys = [
  "positions.professor",
  "positions.assocProfessor",
  "positions.chiefAssistant",
  "positions.assistant",
] as const satisfies readonly TranslationKey[];
type PositionKey = (typeof positionKeys)[number];
type PositionFilter = "all" | PositionKey;

function positionMatches(value: { bg?: string; en?: string } | undefined, filter: PositionKey): boolean {
  const positionValues = [value?.bg, value?.en]
    .filter((text): text is string => Boolean(text))
    .map((text) => text.toLocaleLowerCase());
  const labels = [dictionaries.en[filter], dictionaries.bg[filter]].map((label) => label.toLocaleLowerCase());
  return labels.some((label) => positionValues.some((positionValue) => positionValue.includes(label)));
}

export function TeachersPage() {
  const { t } = useLanguage();
  const [professors, setProfessors] = useState<Professor[] | null>(null);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [position, setPosition] = useState<PositionFilter>("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDebouncedQuery(query), 300);
    return () => window.clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    if (query !== debouncedQuery) return;
    let cancelled = false;
    setProfessors(null);
    setFailed(false);
    fetchProfessors({ page, limit: PAGE_SIZE, search: debouncedQuery.trim() })
      .then((response) => {
        if (cancelled) return;
        setProfessors(response.data);
        setTotalPages(response.pagination.pages);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [page, query, debouncedQuery]);

  const filtered = useMemo(() => {
    if (!professors || position === "all") return professors ?? [];
    return professors.filter((professor) =>
      positionMatches(professor.Basic_Information?.academicPosition, position),
    );
  }, [position, professors]);

  const handleSearch = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handlePageChange = (_: unknown, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box>
      <PageHero titleKey="pages.teachersTitle" subtitleKey="pages.teachersSubtitle" />
      <Container sx={{ py: 5 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mb: 3, justifyContent: "space-between", alignItems: { sm: "center" } }}
        >
          <TextField
            size="small"
            name="search"
            placeholder={t("teachers.searchPlaceholder")}
            value={query}
            onChange={(event) => handleSearch(event.target.value)}
            slotProps={{
              htmlInput: {
                "aria-label": t("teachers.searchPlaceholder"),
                autoComplete: "off",
              },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ width: { xs: "100%", sm: 320 } }}
          />

          <ToggleButtonGroup
            exclusive
            size="small"
            value={position}
            onChange={(_, value: PositionFilter | null) => value && setPosition(value)}
            aria-label={t("teachers.filterAll")}
            sx={{ flexWrap: "wrap" }}
          >
            <ToggleButton value="all">{t("teachers.filterAll")}</ToggleButton>
            {positionKeys.map((key) => (
              <ToggleButton key={key} value={key}>
                {t(key)}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Stack>

        {failed ? (
          <Typography sx={{ py: 6, color: "error.main", textAlign: "center" }}>
            {t("teachers.loadError")}
          </Typography>
        ) : !professors ? (
          <Stack sx={{ py: 8, alignItems: "center" }}>
            <CircularProgress color="primary" />
          </Stack>
        ) : (
          <>
            <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 2 }}>
              {filtered.length} {t("teachers.foundLabel")}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gap: 3,
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                  lg: "repeat(4, 1fr)",
                },
              }}
            >
              {filtered.map((professor, index) => (
                <ProfessorCard key={professor._id} professor={professor} index={index} />
              ))}
            </Box>

            {filtered.length === 0 && (
              <Typography sx={{ py: 6, textAlign: "center", color: "text.secondary" }}>
                0 {t("teachers.foundLabel")}
              </Typography>
            )}

            {totalPages > 1 && (
              <Stack sx={{ mt: 5, alignItems: "center" }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={handlePageChange}
                  color="primary"
                  showFirstButton
                  showLastButton
                />
              </Stack>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}
