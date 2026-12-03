import "./globals.css";

export const metadata = {
  title: "DevLab — Your dev space, on Android",
  description:
    "Open code. Explore data. Test what works — right from your Android phone.",
  applicationName: "DevLab",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "DevLab — Your dev space, on Android",
    description: "Explore projects, run Python, and test local web apps on your phone.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
