import { Geist, Geist_Mono, Pacifico,Exo_2  } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "@/lib/react-query-provider";
import ToastProvider from "@/lib/toastProvider";
import { AuthProvider } from "@/lib/authContext";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const exo = Exo_2({
  variable: "--font-exo-mono",
  subsets: ["latin"],
});



export const metadata = {
  title: "Aim Discover",
  description: "Discover and visualize Product Idea with Aim Discover.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${exo.variable} antialiased`}
      >
   <ReactQueryProvider>
      <ToastProvider />
      <AuthProvider>
        {children}
      </AuthProvider>
    </ReactQueryProvider>
     
      </body>
    </html>
  );
}
