import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Navbar } from "@/components/layout/Navbar";
import { ReactNode } from "react";

const WebsiteLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default WebsiteLayout;
