import "./globals.css";
import RouteBackground from "@/components/RouteBackground";

export const metadata = {
  title: "Case Studies",
  description: "Portfolio case studies",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full w-full overflow-x-hidden antialiased">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Ysabeau+Infant:wght@400&family=Nunito:wght@400;700&family=Inter:wght@400;600;700&family=Roboto:wght@400;700&family=Mardoto:wght@400;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full w-full min-w-0 flex-col overflow-x-hidden">
        <RouteBackground />
        {children}
      </body>
    </html>
  );
}
