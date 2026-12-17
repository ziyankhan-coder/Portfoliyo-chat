import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.scss";
import "../styles/footer-contact.scss";
import "../styles/contact-delivery.scss";
import "../styles/mobile-motion.scss";
import QuickContact from "@/components/QuickContact";
import { identity } from "@/content/portfolio";
export const metadata:Metadata={
  metadataBase:new URL(identity.url),
  title:{default:"Ziyan Khan | Full-Stack Developer & Freelancer",template:"%s | Ziyan Khan"},
  description:identity.description, alternates:{canonical:"/"},
  openGraph:{title:"Ziyan Khan — Full-Stack Developer & Independent Freelancer",description:identity.socialDescription,url:identity.url,siteName:"Ziyan Khan",type:"website",images:[{url:"/images/social-share.webp",width:1200,height:630,alt:"Ziyan Khan — Full-Stack Developer & Independent Freelancer"}]},
  twitter:{card:"summary_large_image",title:"Ziyan Khan — Full-Stack Developer & Independent Freelancer",description:identity.socialDescription,images:["/images/social-share.webp"]},
  icons:{icon:"/icon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}<QuickContact email={identity.email} linkedin={identity.linkedin}/></body></html>;
}
