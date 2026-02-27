import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Research — Shinhyuk Park",
};

export default function ResearchPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-center px-6 pt-20">
        <h1 className="text-3xl font-bold tracking-tight">Research</h1>
        <p className="mt-3 text-muted">Coming soon.</p>
      </main>
      <Footer />
    </>
  );
}
