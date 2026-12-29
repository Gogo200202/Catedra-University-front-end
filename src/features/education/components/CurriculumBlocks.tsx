import { useMemo, useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DataGrid, useGridApiRef } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import Download from "@mui/icons-material/Download";
import ExpandMore from "@mui/icons-material/ExpandMore";
import PictureAsPdf from "@mui/icons-material/PictureAsPdf";
import type { CurriculumSemester } from "../../../data/curricula.ts";
import { exportTablePdf } from "../../../utils/exportTablePdf.ts";
import { useLanguage } from "../../../i18n/useLanguage.ts";

export function CurriculumSemesterBlock({
  levelId,
  levelTitle,
  semester,
  defaultOpen = false,
}: {
  levelId: string;
  levelTitle: string;
  semester: CurriculumSemester;
  defaultOpen?: boolean;
}) {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(defaultOpen);
  const apiRef = useGridApiRef();

  const rows = useMemo(
    () =>
      semester.courses.map((course) => ({
        id: course.name.en,
        course: course.name[lang],
        lectures: course.lecturesPerWeek,
        exercises: course.exercisesPerWeek,
        ects: course.ects,
      })),
    [lang, semester],
  );

  const columns: GridColDef[] = [
    { field: "course", headerName: t("curricula.course"), flex: 1, minWidth: 200 },
    {
      field: "lectures",
      headerName: t("curricula.lectures"),
      type: "number",
      width: 130,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "exercises",
      headerName: t("curricula.exercises"),
      type: "number",
      width: 150,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "ects",
      headerName: t("curricula.ects"),
      type: "number",
      width: 90,
      align: "center",
      headerAlign: "center",
    },
  ];

  const handleExportCsv = () => {
    if (!apiRef.current) return;
    apiRef.current.exportDataAsCsv({
      fileName: `${levelId}-semester-${semester.semester}`,
    });
  };

  const handleExportPdf = () => {
    void exportTablePdf({
      fileName: `${levelId}-semester-${semester.semester}`,
      docTitle: `${levelTitle} — ${t("curricula.semesterLabel")} ${semester.semester}`,
      columns: [
        t("curricula.course"),
        t("curricula.lectures"),
        t("curricula.exercises"),
        t("curricula.ects"),
      ],
      rows: semester.courses.map((course) => [
        course.name[lang],
        String(course.lecturesPerWeek),
        String(course.exercisesPerWeek),
        String(course.ects),
      ]),
    });
  };

  return (
    <Accordion expanded={open} onChange={(_, isOpen) => setOpen(isOpen)} elevation={1} disableGutters>
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Chip
            label={`${t("curricula.semesterLabel")} ${semester.semester}`}
            size="small"
            sx={{ bgcolor: "primary.main", color: "common.white", fontWeight: 700 }}
          />
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {rows.length} {t("curricula.course").toLowerCase()}
          </Typography>
        </Stack>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0 }}>
        <DataGrid
          apiRef={apiRef}
          rows={rows}
          columns={columns}
          autoHeight
          hideFooter
          disableRowSelectionOnClick
          density="compact"
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1,
            "& .MuiDataGrid-columnHeaders": { bgcolor: "action.hover" },
          }}
        />
        <Stack direction="row" spacing={1.5} sx={{ justifyContent: "flex-end", mt: 1.5 }}>
          <Button size="small" variant="outlined" startIcon={<Download />} onClick={handleExportCsv}>
            {t("curricula.exportCsv")}
          </Button>
          <Button
            size="small"
            variant="contained"
            color="secondary"
            startIcon={<PictureAsPdf />}
            onClick={handleExportPdf}
          >
            {t("curricula.exportPdf")}
          </Button>
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}

