import Navbar from "@/components/Navbar";
import catalog from "../assets/solanki-hardware-catalog.pdf";

export default function Catalog() {
  return (
    <>
      <Navbar />

      <div className="container mx-auto px-4 py-16">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">
            Product Catalog
          </h1>

          <p className="text-muted-foreground max-w-xl mx-auto">
            Explore our complete range of premium hardware fittings including
            handles, locks, architectural fittings and accessories.
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-10 flex-wrap">

          <a
            href={catalog}
            download
            className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition"
          >
            Download Catalog
          </a>

          <a
            href={catalog}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-primary text-primary px-6 py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition"
          >
            Open Fullscreen
          </a>

        </div>

        <div className="w-full shadow-2xl rounded-xl overflow-hidden border">
          <iframe
            src={catalog}
            width="100%"
            height="900px"
            className="border-none"
            title="Solanki Traders Catalog"
          />
        </div>

      </div>
    </>
  );
}