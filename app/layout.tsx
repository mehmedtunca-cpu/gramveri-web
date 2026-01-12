import "./globals.css";

export const metadata = {
  title: "GramVeri",
  description: "Anlık piyasa verileri",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" style={{ backgroundColor: "#e7ebf2" }}>
      <body style={{ margin: 0, backgroundColor: "#e7ebf2" }}>
        {children}
      </body>
    </html>
  );
}