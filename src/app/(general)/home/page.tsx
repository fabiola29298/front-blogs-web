
import { Navbar, Footer, Hero, LastBlog, CategoriesExplore } from "@/src/components"



export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
      {/* Navbar */}
      <Navbar/>

      {/* Hero Section */}
      <Hero/>
      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Últimos Blogs Section */}
        <LastBlog/>
        

        {/* Búsqueda y Categorías Section */}
        <CategoriesExplore/>
        
      </div>

      {/* Footer */}
      <Footer/>
    </div>
  )
}
