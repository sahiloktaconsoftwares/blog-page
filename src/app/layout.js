
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// Organization structured data
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Oktacon",
  url: "https://oktacon.com",
  description:
    "Oktacon provides technology solutions and shares insights on AI, web development, mobile applications, cloud computing and digital innovation.",
};

export const metadata = {
  metadataBase: new URL("https://oktacon.com"),

  title: {
    default: "Oktacon Insights | Technology, AI & Digital Innovation",
    template: "%s | Oktacon Insights",
  },

  description:
    "Explore expert insights on artificial intelligence, web development, mobile applications, cloud computing and digital transformation from Oktacon.",

  applicationName: "Oktacon Insights",

  keywords: [
    "Oktacon",
    "Oktacon Insights",
    "technology insights",
    "artificial intelligence",
    "AI development",
    "web development",
    "mobile app development",
    "cloud computing",
    "digital transformation",
    "technology trends",
  ],

  authors: [{ name: "Oktacon" }],
  creator: "Oktacon",
  publisher: "Oktacon",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Oktacon Insights | Technology, AI & Digital Innovation",
    description:
      "Discover technology trends, AI innovations, web development insights and practical ideas for digital growth from Oktacon.",
    siteName: "Oktacon Insights",
    type: "website",
    locale: "en_IN",
    url: "https://oktacon.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Oktacon Insights - Technology, AI and Digital Innovation",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Oktacon Insights | Technology & Innovation",
    description:
      "Explore AI, web development, mobile applications and digital innovation with Oktacon.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}

        {/* Organization JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}
