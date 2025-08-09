import "./globals.css";

export const metadata = {
  title: "Kapilan Ganesh's Portfolio",
  description: "Hello, welcome to my personal portfolio website! I designed this website to showcase my experience and skills as an engineer, directing visitors to my résumé, work experience, project overviews, and contact info.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
