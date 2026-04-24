"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import Grain from "@/components/ui/Grain";

export default function MainLayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CustomCursor />
      <Grain />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
