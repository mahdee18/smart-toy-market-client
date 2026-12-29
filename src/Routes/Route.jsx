import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import PrivateRoute from "./PrivateRoute";
import RouteFallback from "../components/ui/RouteFallback";
import RouteErrorBoundary from "../components/ui/RouteErrorBoundary";
import { queryClient } from "../lib/queryClient";
import { apiFetch } from "../lib/apiClient";
import { toyKeys } from "../hooks/useToys";

// Code-split every page chunk
const Home = lazy(() => import("../pages/Home/Home/Home"));
const Blog = lazy(() => import("../pages/Blogs/Blogs"));
const Login = lazy(() => import("../pages/Login/Login"));
const Register = lazy(() => import("../pages/Register/Register"));
const AllToys = lazy(() => import("../pages/AllToys/AllToys"));
const ProductDetails = lazy(() => import("../pages/Shared/ProductDetails/ProductDetails"));
const MyToys = lazy(() => import("../pages/myToys/myToys"));
const AddAtoys = lazy(() => import("../pages/AddAtoys/AddAtoys"));
const UpdateToy = lazy(() => import("../pages/UpdateToy/UpdateToy"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage/NotFoundPage"));
const Contact = lazy(() => import("../pages/Contact/Contact"));

const withSuspense = (Component) => (
  <Suspense fallback={<RouteFallback />}>
    <Component />
  </Suspense>
);

const withAuth = (Component) => <PrivateRoute>{withSuspense(Component)}</PrivateRoute>;

// Cached loaders keep current pages working without crashes until Steps 3-5
const loadAllToys = ({ request }) =>
  queryClient.ensureQueryData({
    queryKey: toyKeys.list(),
    queryFn: ({ signal }) => apiFetch("/alltoys", { signal: signal || request.signal }),
  });

const loadToyById = ({ params, request }) =>
  queryClient.ensureQueryData({
    queryKey: toyKeys.detail(params.id),
    queryFn: ({ signal }) =>
      apiFetch(`/alltoys/${params.id}`, { signal: signal || request.signal }),
  });

const loadToyForEdit = ({ params, request }) =>
  queryClient.ensureQueryData({
    queryKey: toyKeys.edit(params.id),
    queryFn: ({ signal }) =>
      apiFetch(`/update/${params.id}`, { signal: signal || request.signal }),
  });

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        errorElement: <RouteErrorBoundary />,
        children: [
          {
            index: true,
            element: withSuspense(Home),
            loader: loadAllToys,
          },
          { path: "blogs", element: withSuspense(Blog) },
          { path: "login", element: withSuspense(Login) },
          { path: "register", element: withSuspense(Register) },
          { path: "contact", element: withSuspense(Contact) },
          {
            path: "alltoys",
            element: withSuspense(AllToys),
            loader: loadAllToys,
          },
          {
            path: "categories/:id",
            element: withAuth(ProductDetails),
            loader: loadToyById,
          },
          {
            path: "alltoys/:id",
            element: withAuth(ProductDetails),
            loader: loadToyById,
          },
          {
            path: "myToys",
            element: withAuth(MyToys),
          },
          {
            path: "addAtoy",
            element: withAuth(AddAtoys), // Fixed: now protected
          },
          {
            path: "update/:id",
            element: withAuth(UpdateToy), // Fixed: now protected
            loader: loadToyForEdit,
          },
          { path: "*", element: withSuspense(NotFoundPage) },
        ],
      },
    ],
  },
]);

export default router;