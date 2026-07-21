import "./globals.css";

export const metadata = {
  title: "Accredian Enterprise | Upskilling Solutions for Teams",
  description:
    "Accredian Enterprise partners with organizations to upskill teams in Data Science, AI, and emerging tech through outcome-driven learning programs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
