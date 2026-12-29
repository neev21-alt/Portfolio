import "./globals.css";

const title = "Neev Savla, software developer in Mumbai";
const description =
  "Cyber Security Engineering undergraduate building Java, web and AI-powered applications. Looking for a software development internship.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
