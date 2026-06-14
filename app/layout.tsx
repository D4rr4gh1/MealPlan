
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Meal Plan",
  description: "Personal meal planner",
  manifest: "/manifest.json"
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}</body></html>;
}
