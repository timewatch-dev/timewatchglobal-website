// These solution pages are still near-copies of the ones on timewatchindia.com
// (about 70% of sentences identical, checked 22 Dec 2026), and Google picks the
// India URL as canonical for them. Keep them out of the index on the global site
// (they stay reachable and their links are followed) until global-specific
// versions exist. They are also left out of sitemap.js.
export const metadata = {
  robots: { index: false, follow: true },
};

export default function SolutionsCopyLayout({ children }) {
  return children;
}
