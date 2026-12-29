// src/routes/router.jsx
import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import Main from "../Layout/Main";
import PrivateRoute from "./PrivateRoute";
import RouteFallback from "../components/ui/RouteFallback";
import RouteErrorBoundary from "../components/ui/RouteErrorBoundary";

// Lazy-load route chunks for optimal LCP & bundle splitting
const Home = lazy(() => import("../pages/Home/Home/Home"));
const Blog = lazy(() => import("../pages/Blogs/Blogs"));
const Login = lazy(() => import("../pages/Login/Login"));
const Register = lazy(() => import("../pages/Register/Register"));
const AllToys = lazy(() => import("../pages/AllToys/AllToys"));
const ProductDetails = lazy(() => import("../pages/Shared/ProductDetails/ProductDetails"));
const MyToys = lazy(() => import("../pages/myToys/myToys")); // Rename folder/file to PascalCase later!
const AddToy = lazy(() => import("../pages/AddAtoys/AddAtoys"));
const UpdateToy = lazy(() => import("../pages/UpdateToy/UpdateToy"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage/NotFoundPage"));

const withSuspense = (Component) => (
  <Suspense fallback={<RouteFallback />}>
    <Component />
  </Suspense>
);

const withAuth = (Component) => (
  <PrivateRoute>{withSuspense(Component)}</PrivateRoute>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        errorElement: <RouteErrorBoundary />,
        children: [
          { index: true, element: withSuspense(Home) },
          { path: "toys", element: withSuspense(AllToys) },
          { path: "toys/:id", element: withAuth(ProductDetails) },
          { path: "blogs", element: withSuspense(Blog) },
          { path: "login", element: withSuspense(Login) },
          { path: "register", element: withSuspense(Register) },

          // Protected Dashboard Routes
          { path: "dashboard/my-toys", element: withAuth(MyToys) },
          { path: "dashboard/add-toy", element: withAuth(AddToy) },
          { path: "dashboard/edit/:id", element: withAuth(UpdateToy) },

          // Backward-compatible redirects (clean RESTful migration)
          { path: "alltoys", element: <Navigate to="/toys" replace /> },
          { path: "alltoys/:id", element: <RedirectToToy /> },
          { path: "categories/:id", element: <RedirectToToy /> },
          { path: "myToys", element: <Navigate to="/dashboard/my-toys" replace /> },
          { path: "addAtoy", element: <Navigate to="/dashboard/add-toy" replace /> },
          { path: "update/:id", element: <RedirectToEdit /> },

          { path: "*", element: withSuspense(NotFoundPage) },
        ],
      },
    ],
  },
]);

// Dynamic param redirect helpers
import { useParams } from "react-router-dom";

function RedirectToToy() {
  const { id } = useParams();
  return <Navigate to={`/toys/${id}`} replace />;
}

function RedirectToEdit() {
  const { id } = useParams();
  return <Navigate to={`/dashboard/edit/${id}`} replace />;
}

export default router;