/** @type {import('next').NextConfig} */
const nextConfig = {
  // The "all-in-one HRMS" post was merged into the main "best HRMS software in
  // India" page, so the old URL redirects permanently to avoid two pages
  // competing for the same search intent.
  async redirects() {
    return [
      {
        source: "/blog/best-all-in-one-hrms-software-for-growing-businesses-in-2026",
        destination: "/blog/best-hrms-software-india-2026",
        permanent: true,
      },
      // Both HRIS posts competed for the same "HRIS systems" searches; the
      // company-size guide was merged into the HRIS systems list.
      {
        source: "/blog/best-hris-for-small-midsize-large-business",
        destination: "/blog/hris-systems-examples-list",
        permanent: true,
      },
      // The CTC guide ranked for "calculator" searches but had no calculator;
      // its reference tables now live on the calculator page itself.
      {
        source: "/blog/ctc-to-in-hand-salary-calculator-guide",
        destination: "/tools/ctc-to-in-hand-calculator",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
