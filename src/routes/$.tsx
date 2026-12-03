import {createFileRoute, notFound} from "@tanstack/react-router";
import {NotFound} from "@/components/NotFound";
import {getNotFoundSeo} from "@/lib/seo";

export const Route = createFileRoute("/$")({
  loader: () => {
    throw notFound();
  },
  head: () => getNotFoundSeo(),
  component: NotFound,
  notFoundComponent: NotFound,
});
