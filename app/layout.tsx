import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xe Ghép Ninh Giang - Hải Phòng | Bao Xe - Giá Hợp Lý - Đón Tận Nơi",
  description:
    "Dịch vụ xe ghép chuyên tuyến Ninh Giang (Hải Dương) ↔ Hải Phòng. Xe VinFast đời mới, đón tận nơi, giá hợp lý. Hotline: 0388 916 380",
  keywords:
    "xe ghép, xe ghép ninh giang, xe ghép hải phòng, xe ghép ninh giang hải phòng, xe đi hải phòng, xe đi ninh giang, bao xe, đón tận nơi",
  openGraph: {
    title: "Xe Ghép Ninh Giang - Hải Phòng",
    description:
      "Bao xe - Giá hợp lý - Đón tận nơi. Xe VinFast đời mới, dịch vụ chuyên nghiệp. Hotline: 0388 916 380",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" style={{ scrollBehavior: "smooth" }}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
