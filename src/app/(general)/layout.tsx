
import { Navbar, Footer} from "@/src/components"


export default function ShopLayout( { children }: {
  children: React.ReactNode;
} ) {
  return (
    <main className="min-h-screen">

      {/* Navbar */}
      <Navbar/>

      <div className="px-0 sm:px-10" style={{ backgroundColor: "#1A1330" }}>
        { children }

      </div>

      {/* Footer */}
      <Footer/>
    </main>
  );
}