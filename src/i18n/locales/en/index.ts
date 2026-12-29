import { common } from "./common.ts";
import { auth } from "./auth.ts";
import { home } from "./home.ts";
import { teachers } from "./teachers.ts";
import { admin } from "./admin.ts";
import { education } from "./education.ts";
import { research } from "./research.ts";
import { content } from "./content.ts";

export const en = {
  ...common,
  ...auth,
  ...home,
  ...teachers,
  ...admin,
  ...education,
  ...research,
  ...content,
}
