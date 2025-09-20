
import { titleFont } from '@/src/config/fonts';

import Link from 'next/link'; 
import { House, Folder, Library } from 'lucide-react';
import { ActiveLink } from '../active-link/ActiveLink';
const iconSize = 12;
const navItems = [
  {path: '/home', text: 'Inicio',icon: <House size={iconSize} />},
  {path: '/search', text: 'Search',icon: <Library size={iconSize} />},
  {path: '/blog/mi-primer-blog', text: 'Blog',icon: <Folder size={iconSize} />},

  {path: '/my-profile', text: 'My Profile',icon: <Folder size={iconSize} />},
  {path: '/my-profile/new-blog', text: 'New Blog',icon: <Folder size={iconSize} />}, 
]

export const Navbar = () => {
    return (
    <nav className="border-b border-gray-700" style={{ backgroundColor: "#130F20" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 text-white">
            {/* Logo */ } 
            <div>
              <Link
                href="/">
                <span className={ `${ titleFont.className } antialiased font-bold` } >BlogHub</span>
                <span> | Blogs</span>
              </Link>
            </div>
            {/* Menu Center */ }
            <div className="hidden md:block">
             <div className="ml-10 flex gap-4 items-baseline">
              {
                navItems.map ( navItem => (
                   <ActiveLink key={navItem.path} { ...navItem }  /> 
                ) )
              } 

             </div> 
            </div>
          </div>
        </div>
      </nav>
    )
}