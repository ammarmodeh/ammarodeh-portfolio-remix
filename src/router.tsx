import { createBrowserRouter, Outlet, ScrollRestoration } from "react-router";

import ErrorPage from "@/pages/ErrorPage";
import Home from "@/pages/Home";

function RootLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    // Also handles unknown URLs: the router raises a 404 for them.
    errorElement: <ErrorPage />,
    children: [{ index: true, element: <Home /> }],
  },
]);
