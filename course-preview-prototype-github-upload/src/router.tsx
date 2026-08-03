import { createBrowserRouter } from "react-router-dom";

import App from "./App.tsx";
import { APP_PAGES } from "./constants/routingConstants.ts";
import CourseSettings from "./pages/course-settings/CourseSettings.tsx";
import Dashboard from "./pages/dashboard/Dashboard.tsx";
import Gradebook from "./pages/gradebook/Gradebook.tsx";
import InstructorCenterFlow from "./pages/instructor-center/InstructorCenterFlow.tsx";
import { LPNChildRoutes } from "./pages/learning-path/LearningPath.router.tsx";
import LearningPath from "./pages/learning-path/LearningPath.tsx";
import MoreTools from "./pages/more-tools/MoreTools.tsx";
import RouteAdapter from "./pages/route-adapter/RouteAdapter.tsx";
import Support from "./pages/support/Support.tsx";

export const mindtapRoutes = [
  {
    path: APP_PAGES.Dashboard,
    element: <Dashboard />,
  },
  {
    path: APP_PAGES.LearningPath,
    element: <LearningPath />,
    children: LPNChildRoutes,
  },
  {
    path: APP_PAGES.CourseSettings,
    element: <CourseSettings />,
  },
  {
    path: APP_PAGES.Gradebook,
    element: <Gradebook />,
  },
  {
    path: APP_PAGES.MoreTools,
    element: <MoreTools />,
  },
  {
    path: APP_PAGES.Support,
    element: <Support />,
  },
];

export const routes = [
  {
    path: "index.html",
    element: <RouteAdapter />,
  },
  {
    path: "/",
    children: [
      {
        index: true,
        element: <InstructorCenterFlow />,
      },
      {
        element: <App />,
        children: mindtapRoutes,
      },
    ],
  },
];

const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});

export default router;
