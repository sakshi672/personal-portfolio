import type { Metadata } from "next";
import "./globals.css";
import "./collections.css";
export const metadata:Metadata={title:"Sakshi Gupta — A Mind in Motion",description:"An evolving creative portfolio exploring design, technology and human experience.",openGraph:{title:"Sakshi Gupta — A Mind in Motion",description:"An evolving creative portfolio exploring design, technology and human experience.",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
