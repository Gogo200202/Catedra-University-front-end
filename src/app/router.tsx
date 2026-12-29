import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import { RootLayout } from "../features/layout/components/RootLayout.tsx";
import { RequireAdmin } from "../features/auth/components/RequireAdmin.tsx";
import { RouteError } from "./RouteError.tsx";

const HomePage = lazy(() =>
  import("./routes/mainPages/HomePage.tsx").then((m) => ({ default: m.HomePage })),
);
const AboutPage = lazy(() =>
  import("./routes/mainPages/AboutPage.tsx").then((m) => ({ default: m.AboutPage })),
);
const TeachersPage = lazy(() =>
  import("./routes/mainPages/TeachersPage.tsx").then((m) => ({ default: m.TeachersPage })),
);
const TeacherDetailPage = lazy(() =>
  import("./routes/detail/TeacherDetailPage.tsx").then((m) => ({
    default: m.TeacherDetailPage,
  })),
);
const EducationPage = lazy(() =>
  import("./routes/mainPages/EducationPage.tsx").then((m) => ({
    default: m.EducationPage,
  })),
);
const EducationDegreeDetailPage = lazy(() =>
  import("./routes/detail/EducationDegreeDetailPage.tsx").then((m) => ({
    default: m.EducationDegreeDetailPage,
  })),
);
const CurriculaPage = lazy(() =>
  import("./routes/mainPages/CurriculaPage.tsx").then((m) => ({ default: m.CurriculaPage })),
);
const SchedulesPage = lazy(() =>
  import("./routes/mainPages/SchedulesPage.tsx").then((m) => ({ default: m.SchedulesPage })),
);
const ProjectsPage = lazy(() =>
  import("./routes/mainPages/ProjectsPage.tsx").then((m) => ({ default: m.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import("./routes/detail/ProjectDetailPage.tsx").then((m) => ({
    default: m.ProjectDetailPage,
  })),
);
const PublicationsPage = lazy(() =>
  import("./routes/mainPages/PublicationsPage.tsx").then((m) => ({
    default: m.PublicationsPage,
  })),
);
const PublicationDetailPage = lazy(() =>
  import("./routes/detail/PublicationDetailPage.tsx").then((m) => ({
    default: m.PublicationDetailPage,
  })),
);
const NewsPage = lazy(() =>
  import("./routes/mainPages/NewsPage.tsx").then((m) => ({ default: m.NewsPage })),
);
const NewsDetailPage = lazy(() =>
  import("./routes/detail/NewsDetailPage.tsx").then((m) => ({
    default: m.NewsDetailPage,
  })),
);
const ContactsPage = lazy(() =>
  import("./routes/mainPages/ContactsPage.tsx").then((m) => ({ default: m.ContactsPage })),
);
const NotFoundPage = lazy(() =>
  import("./routes/mainPages/NotFoundPage.tsx").then((m) => ({ default: m.NotFoundPage })),
);
const UmisPage = lazy(() =>
  import("./routes/mainPages/UmisPage.tsx").then((m) => ({ default: m.UmisPage })),
);
const EPublishingPage = lazy(() =>
  import("./routes/mainPages/EPublishingPage.tsx").then((m) => ({
    default: m.EPublishingPage,
  })),
);
const JournalPage = lazy(() =>
  import("./routes/mainPages/JournalPage.tsx").then((m) => ({ default: m.JournalPage })),
);
const CareerCentrePage = lazy(() =>
  import("./routes/mainPages/CareerCentrePage.tsx").then((m) => ({
    default: m.CareerCentrePage,
  })),
);
const AdminPanelPage = lazy(() =>
  import("./routes/admin/AdminPanelPage.tsx").then((m) => ({
    default: m.AdminPanelPage,
  })),
);
const CreateTeacherPage = lazy(() =>
  import("./routes/admin/CreateTeacherPage.tsx").then((m) => ({
    default: m.CreateTeacherPage,
  })),
);
const CreateStudentAccountPage = lazy(() =>
  import("./routes/admin/CreateStudentAccountPage.tsx").then((m) => ({
    default: m.CreateStudentAccountPage,
  })),
);
const EditTeacherPage = lazy(() =>
  import("./routes/admin/EditTeacherPage.tsx").then((m) => ({
    default: m.EditTeacherPage,
  })),
);
const CreateEventPage = lazy(() =>
  import("./routes/admin/CreateEventPage.tsx").then((m) => ({
    default: m.CreateEventPage,
  })),
);
const EditEventPage = lazy(() =>
  import("./routes/admin/EditEventPage.tsx").then((m) => ({
    default: m.EditEventPage,
  })),
);
const CreateSchedulePage = lazy(() =>
  import("./routes/admin/CreateSchedulePage.tsx").then((m) => ({
    default: m.CreateSchedulePage,
  })),
);
const AccountPage = lazy(() =>
  import("./routes/mainPages/AccountPage.tsx").then((m) => ({
    default: m.AccountPage,
  })),
);
const EditAccountPage = lazy(() =>
  import("./routes/mainPages/EditAccountPage.tsx").then((m) => ({
    default: m.EditAccountPage,
  })),
);
export const router = createBrowserRouter([
  {
    Component: RootLayout,
    errorElement: <RouteError />,
    children: [
      { path: "/", Component: HomePage },
      { path: "/about", Component: AboutPage },
      { path: "/teachers", Component: TeachersPage },
      { path: "/teachers/:id", Component: TeacherDetailPage },
      {
        path: "/education",
        lazy: async () => {
          const { EducationIndex } = await import("../features/routing/components/Redirects.tsx");
          return { Component: EducationIndex };
        },
      },
      { path: "/education/:level", Component: EducationPage },
      { path: "/education/:level/:id", Component: EducationDegreeDetailPage },
      { path: "/education/curricula", Component: CurriculaPage },
      { path: "/education/schedules", Component: SchedulesPage },
      {
        path: "/research",
        lazy: async () => {
          const { ResearchIndex } = await import("../features/routing/components/Redirects.tsx");
          return { Component: ResearchIndex };
        },
      },
      { path: "/research/projects", Component: ProjectsPage },
      { path: "/research/projects/:id", Component: ProjectDetailPage },
      { path: "/research/publications", Component: PublicationsPage },
      { path: "/research/publications/:id", Component: PublicationDetailPage },
      { path: "/news", Component: NewsPage },
      { path: "/news/:id", Component: NewsDetailPage },
      { path: "/contacts", Component: ContactsPage },
      { path: "/systems/umis", Component: UmisPage },
      { path: "/systems/e-publishing", Component: EPublishingPage },
      { path: "/systems/journal", Component: JournalPage },
      { path: "/systems/career", Component: CareerCentrePage },
      {
        path: "/admin",
        Component: RequireAdmin,
        children: [
          { index: true, Component: AdminPanelPage },
          { path: "professor/create", Component: CreateTeacherPage },
          { path: "teachers/edit/:id", Component: EditTeacherPage },
          { path: "students/create", Component: CreateStudentAccountPage },
          { path: "events/create", Component: CreateEventPage },
          { path: "events/edit/:id", Component: EditEventPage },
          { path: "schedules/create", Component: CreateSchedulePage },
        ],
      },
      { path: "/account", Component: AccountPage },
      { path: "/account/edit", Component: EditAccountPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
