import { Button } from "../../ui/button"

 
 
export const Hero = () => {
    return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Descubre el mundo del
            <span className="text-purple-400"> conocimiento</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 text-pretty">
            Explora artículos, tutoriales y recursos sobre tecnología, diseño y desarrollo web
          </p>
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
            Explorar Blogs
          </Button>
        </div>
      </section>
      
    )
}