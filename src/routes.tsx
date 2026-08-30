import { Navigate } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";

import Layout from "@/components/Layout";
import Index from "./pages/Index";
import Services from "./pages/Services";
import ForeignInvestors from "./pages/ForeignInvestors";
import JoinUs from "./pages/JoinUs";
import AboutUs from "./pages/AboutUs";
import News from "./pages/News";
import NewsArticle from "./pages/NewsArticle";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import { LOCALES } from "@/config/locales";

export const routes: RouteRecord[] = [
  {
    path: "/:locale",
    element: <Layout />,
    // Tells the prerenderer which locales to expand this dynamic segment into.
    getStaticPaths: () => LOCALES.map((l) => `/${l}`),
    children: [
      { index: true, element: <Index />, entry: "src/pages/Index.tsx" },
      { path: "services", element: <Services />, entry: "src/pages/Services.tsx" },
      { path: "about", element: <AboutUs />, entry: "src/pages/AboutUs.tsx" },
      { path: "investors", element: <ForeignInvestors />, entry: "src/pages/ForeignInvestors.tsx" },
      { path: "join", element: <JoinUs />, entry: "src/pages/JoinUs.tsx" },
      { path: "news", element: <News />, entry: "src/pages/News.tsx" },
      { path: "news/:id", element: <NewsArticle />, entry: "src/pages/NewsArticle.tsx" },
      { path: "contact", element: <Contact />, entry: "src/pages/Contact.tsx" },
      // A bad path under a good locale is a 404. This used to redirect to the
      // home page, which made the 404 page unreachable and told crawlers that
      // every mistyped URL was a valid page.
      { path: "*", element: <NotFound />, entry: "src/pages/NotFound.tsx" },
    ],
  },
  { path: "/", element: <Navigate to="/en" replace /> },
  // Prerendered to dist/404.html so the host can serve a real 404 status.
  { path: "/404", element: <NotFound />, entry: "src/pages/NotFound.tsx" },
  { path: "*", element: <Navigate to="/en" replace /> },
];
