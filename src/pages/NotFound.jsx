import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const NotFound = () => (
  <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
    <Seo
      title="Page not found | Ihsan Ullah Fareed"
      description="The page you requested could not be found."
      robots="noindex,follow"
    />
    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">404</p>
    <h1 className="mt-4 text-4xl font-semibold">Page not found</h1>
    <p className="mt-4 max-w-lg text-zinc-400">
      The page may have moved or the address may be incorrect.
    </p>
    <Link
      className="mt-8 rounded-full bg-amber-400 px-6 py-3 font-semibold text-zinc-950 hover:bg-amber-300"
      to="/"
    >
      Return to home
    </Link>
  </main>
);

export default NotFound;
