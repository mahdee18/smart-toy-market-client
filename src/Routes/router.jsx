import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import PrivateRoute from "./PrivateRoute";
import RouteFallback from "../components/ui/RouteFallback";
import RouteErrorBoundary from "../components/ui/RouteErrorBoundary";

const Home = lazy(() => import("../pages/Home/Home/Home"));
const Blog = lazy(() => import("../pages/Blogs/Blogs"));
const Contact = lazy(() => import("../pages/Contact/Contact"));
const Login = lazy(() => import("../pages/Login/Login"));
const Register = lazy(() => import("../pages/Register/Register"));
const AllToys = lazy(() => import("../pages/AllToys/AllToys"));
const ProductDetails = lazy(() => import("../pages/Shared/ProductDetails/ProductDetails"));
const MyToys = lazy(() => import("../pages/myToys/myToys"));
const AddAtoys = lazy(() => import("../pages/AddAtoys/AddAtoys"));
const UpdateToy = lazy(() => import("../pages/UpdateToy/UpdateToy"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage/NotFoundPage"));

const withSuspense = (Component) => (
  <Suspense fallback={<RouteFallback />}>
    <Component />
  </Suspense>
);

const withAuth = (Component) => <PrivateRoute>{withSuspense(Component)}</PrivateRoute>;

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
          { path: "blogs", element: withSuspense(Blog) },
          { path: "contact", element: withSuspense(Contact) },
          { path: "login", element: withSuspense(Login) },
          { path: "register", element: withSuspense(Register) },
          { path: "alltoys", element: withSuspense(AllToys) },
          { path: "categories/:id", element: withAuth(ProductDetails) },
          { path: "alltoys/:id", element: withAuth(ProductDetails) },
          { path: "myToys", element: withAuth(MyToys) },
          { path: "addAtoy", element: withAuth(AddAtoys) },
          { path: "update/:id", element: withAuth(UpdateToy) },
          { path: "*", element: withSuspense(NotFoundPage) },
        ],
      },
    ],
  },
]);

export default router;