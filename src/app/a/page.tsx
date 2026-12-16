import type { Metadata } from "next";
import Home from "../page";

// Version A of the A/B design vote (www.laanga.xyz/a): the current portfolio.
// Version B (/b) is the minimal site, proxied in next.config.ts. Both stay out
// of search results and point to the home page as canonical.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default Home;
