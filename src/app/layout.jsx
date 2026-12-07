import "./globals.css";

export const metadata = {
  title: "BlogVista — Stories for the curious",
  description: "Thoughtful stories and practical ideas to help you stay curious and keep growing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="m-0 bg-[#fbfaf7] font-sans text-[#1c2633] antialiased">{children}</body>
    </html>
  );
}
