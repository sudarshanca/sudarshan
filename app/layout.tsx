import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
const geist=Geist({variable:"--font-geist-sans",subsets:["latin"]});
export const metadata:Metadata={title:"Sudarshan Reddy CA | Full Stack Developer",description:"Full Stack Developer portfolio featuring web and mobile applications, technical skills and selected projects."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en" className={geist.variable}><body className="antialiased">{children}</body></html>}