import "./globals.css";

export const metadata = { 
  title: "Elegant Stay Boutique Hotel | Luxury Hotel in Cityville",
  description: "Discover Elegant Stay, a boutique hotel offering luxurious accommodations, exceptional dining, and personalized service. Book your stay today!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}