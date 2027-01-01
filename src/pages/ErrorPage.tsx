import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center gap-6 px-5 text-center">
      <h1 className="heading">
        {notFound ? "Page not found" : "Something went wrong"}
      </h1>
      <p className="text-white-200">
        {notFound
          ? "This page doesn't exist or has moved."
          : "Reload the page to try again."}
      </p>
      <Link to="/" className="text-purple underline underline-offset-8">
        Go to the homepage
      </Link>
    </main>
  );
}
