import { Button } from "../../ui/button"
import Link from 'next/link';
 
 
export const Hero = () => {
    return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            El mejor espacio para compartir tus
            <span className="text-purple-400"> blogs</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 text-pretty">
            Explora blogs, tutoriales y recursos sobre tecnología, diseño y desarrollo web
          </p>
          <Link href="/search" passHref>
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                  Explorar
              </Button>
          </Link>
        </div>
      </section>
      
    )
}