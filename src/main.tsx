import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes";
import "./index.css";
import "./i18n";

/**
 * Entry point for vite-react-ssg.
 *
 * The same module drives the dev server, the client bundle, and the build-time
 * prerender, so every route ships as real HTML. This matters because the AI
 * crawlers the firm wants to be found by — GPTBot, ClaudeBot, PerplexityBot —
 * do not execute JavaScript, and previously received an empty <div id="root">.
 *
 * vite-react-ssg supplies the router and the react-helmet-async provider, so
 * there is no BrowserRouter or HelmetProvider to mount here.
 */
export const createRoot = ViteReactSSG({ routes });
