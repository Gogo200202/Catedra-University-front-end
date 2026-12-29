import type { ReactNode } from "react";
import Chip from "@mui/material/Chip";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CheckCircle from "@mui/icons-material/CheckCircle";
import type { BilingualText } from "../../../../api/professorsApi.ts";
import { localized } from "./teacherProfileUtils.ts";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Paper elevation={1} sx={{ p: { xs: 2.5, md: 3 } }}>
      <Typography variant="h6" component="h2" sx={{ fontWeight: 700, color: "primary.main", mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Paper>
  );
}

export function BulletList({ items }: { items: string[] }) {
  const presentItems = items.filter(Boolean);
  if (presentItems.length === 0) return null;

  return (
    <List disablePadding>
      {presentItems.map((item, index) => (
        <ListItem key={`${index}-${item}`} disableGutters sx={{ py: 0.5, alignItems: "flex-start" }}>
          <ListItemIcon sx={{ minWidth: 32, mt: 0.5 }}>
            <CheckCircle sx={{ color: "secondary.main", fontSize: 18 }} />
          </ListItemIcon>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {item}
          </Typography>
        </ListItem>
      ))}
    </List>
  );
}

export function LocalizedChips({
  values,
  lang,
}: {
  values: BilingualText[];
  lang: "bg" | "en";
}) {
  const labels = values.map((value) => localized(value, lang)).filter(Boolean);
  if (labels.length === 0) return null;

  return (
    <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", rowGap: 1 }}>
      {labels.map((label, index) => (
        <Chip key={`${index}-${label}`} label={label} size="small" variant="outlined" />
      ))}
    </Stack>
  );
}
