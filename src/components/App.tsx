import { useMemo } from "react";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "@/router";

export function App({ initialUrl }: { initialUrl?: string }) {
  const router = useMemo(
    () => getRouter(typeof window === "undefined" ? initialUrl : undefined),
    [initialUrl],
  );
  return <RouterProvider router={router} />;
}
