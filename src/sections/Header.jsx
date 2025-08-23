import React from 'react';
import { FaXmark, FaBars } from 'react-icons/fa6';
import { Link } from 'react-scroll';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navItem = [
    { link: 'Home', path: 'home' },
    { link: 'About', path: 'about' },
    { link: 'Services', path: 'services' },
    { link: 'Projects', path: 'projects' },
    { link: 'Contact', path: 'contact' },
  ];

  return (
    <nav className="w-full flex bg-white justify-between items-center lg:px-16 px-6 py-4 sticky top-0 z-50">
      {/* Logo */}
      <h1 className="text-black md:text-4xl text-3xl font-bold font-rubik">
        Prime <span className="text-yellow-500 italic">Structures</span>
      </h1>

      {/* Nav links (visible on md & lg) */}
      <ul className="hidden md:flex justify-center items-center gap-6">
        {navItem.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              spy={true}
              offset={-100}
              smooth={true}
              duration={500}
              onClick={closeMenu}
              className="text-black uppercase font-bold cursor-pointer p-3 rounded-full hover:bg-yellow-500 hover:text-black text-[15px]"
            >
              {item.link}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile menu button (only visible on small screens) */}
      <div className="md:hidden text-3xl cursor-pointer" onClick={toggleMenu}>
        {isMenuOpen ? <FaXmark /> : <FaBars />}
      </div>

      {/* Mobile dropdown (only for small screens) */}
      {isMenuOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white flex flex-col items-center gap-6 py-6 shadow-md md:hidden">
          {navItem.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                spy={true}
                offset={-100}
                smooth={true}
                duration={500}
                onClick={closeMenu}
                className="text-black uppercase font-bold cursor-pointer p-3 rounded-full hover:bg-yellow-500 hover:text-black text-[15px]"
              >
                {item.link}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Header;
