import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import App from "../App";
import PageLoader from "../components/common/PageLoader";
import RequireAuth from "../components/common/RequireAuth";

const LoginPage = lazy(() => import("../pages/LoginPage"));
const RegisterPage = lazy(() => import("../pages/RegisterPage"));
const UserFormPage = lazy(() => import("../pages/UserFormPage"));
const AudioCollectorPage = lazy(() => import("../pages/AudioCollectorPage"));
const AdminPanelPage = lazy(() => import("../pages/AdminPanelPage"));
const MMSEPage = lazy(() => import("../pages/MMSEPage"));
const MoCAPage = lazy(() => import("../pages/MoCAPage"));
const MMSESubmitPage = lazy(() => import("../pages/MMSESubmitPage"));
const MoCASubmitPage = lazy(() => import("../pages/MoCASubmitPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const withSuspense = (element: JSX.Element) => <Suspense fallback={<PageLoader />}>{element}</Suspense>;

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        {
          index: true,
          element: <Navigate to="/collector" replace />,
        },
        {
          path: "login",
          element: withSuspense(<LoginPage />),
        },
        {
          path: "register",
          element: withSuspense(<RegisterPage />),
        },
        {
          path: "collector",
          element: withSuspense(
            <RequireAuth>
              <AudioCollectorPage />
            </RequireAuth>,
          ),
        },
        {
          path: "user-form",
          element: withSuspense(
            <RequireAuth>
              <UserFormPage />
            </RequireAuth>,
          ),
        },
        {
          path: "admin",
          element: withSuspense(
            <RequireAuth role="admin">
              <AdminPanelPage />
            </RequireAuth>,
          ),
        },
        {
          path: "mmse",
          element: withSuspense(
            <RequireAuth>
              <MMSEPage />
            </RequireAuth>,
          ),
        },
        {
          path: "moca",
          element: withSuspense(
            <RequireAuth>
              <MoCAPage />
            </RequireAuth>,
          ),
        },
        {
          path: "mmse/submit",
          element: withSuspense(
            <RequireAuth>
              <MMSESubmitPage />
            </RequireAuth>,
          ),
        },
        {
          path: "moca/submit",
          element: withSuspense(
            <RequireAuth>
              <MoCASubmitPage />
            </RequireAuth>,
          ),
        },
        {
          path: "*",
          element: withSuspense(<NotFoundPage />),
        },
      ],
    },
  ],
  {
    basename: "/app",
  },
);

