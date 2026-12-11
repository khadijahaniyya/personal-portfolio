import "./globals.css";

export const metadata = {
  title: "Khadija Haniyya — Student Developer",
  description: "Khadija Haniyya's portfolio: skills, project work, education, and ways to connect.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
