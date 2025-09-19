
import { titleFont } from '@/src/config/fonts';

import Link from 'next/link';  
import { ActiveLink } from '../active-link/ActiveLink'; 

const navItems = [
  {path: '/terminos', text: 'Términos'},
  {path: '/privacidad', text: 'Privacidad' },
  {path: '/contacto', text: 'Contacto' },
]

export const Footer = () => {
    return (
    <footer className="border-t border-gray-700 py-8" style={{ backgroundColor: "#130F20" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        
        <div className="text-center">
          {/* Logo */ } 
          <div>
            <Link
              href="/">
              <span className={ `${ titleFont.className } antialiased font-bold` } >BlogHub</span>
              <span> | Blogs</span>
            </Link>
          </div> 
          <p className="text-gray-400">Tu fuente de conocimiento en tecnología y desarrollo</p>

          <div className="mt-4 space-x-6 ">       
           <div className="flex justify-center ">
            {
              navItems.map ( navItem => (
                 <ActiveLink key={navItem.path} { ...navItem }  /> 
              ) )
            } 

           </div> 
          </div>
          
        </div>
         
      </div>
    </footer>
 
      
    )
}