
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provide";
import { AuthProvider } from "@/contexts/AuthContext";


const inter = Inter({ subsets: ["latin"], display: "swap" });



export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Get the current pathname

  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <div className="flex min-h-screen flex-col">
           <AuthProvider>
            <main className="flex-1">{children}</main>
          </AuthProvider>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}