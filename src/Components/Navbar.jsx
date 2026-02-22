import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RiMenu2Line } from "react-icons/ri";
import { MdCloseFullscreen } from "react-icons/md";
const Navbar = () => {
      // scrolled
      const [isScrolled, setIsScrolled] = useState(false)
      useEffect(() => {
            const handleScroll = () => {
                  setIsScrolled(window.screenY > 50)
            }
            window.addEventListener('scroll', handleScroll)
            return () => {
                  window.removeEventListener('scroll', handleScroll)
            }
      }, [])
      // click menu
      const [isOpenNav, setIsOpenNav] = useState(false)
      return (
            <section className={` w-full top-0 left-0 fixed shadow-md backdrop-blur-md shadow-gray-500 z-50 ${isScrolled ? '' : ''}`}>
                  <nav className='flex justify-between items-center container h-14' data-aos='zoom-in' data-aos-delay='450'>
                        {/* logo */}
                        <div>
                              <Link to={'/'} className='font-title'>john <span className='text-red-600'>dio</span></Link>
                        </div>
                        {/* menu */}
                        <div className='py-14 hidden md:block'>
                              <div className='flex justify-between items-center gap-7 '>
                                    <Link to={'/'} className='font-text'>home</Link>
                                    <Link to={'/service'} className='font-text'>service</Link>
                                    <Link to={'/about'} className='font-text'>about</Link>
                                    <Link to={'/blog'} className='font-text'>blog</Link>
                                    <Link to={'/contact'} className='font-text'>contact</Link>
                                    <Link to={'/faq'} className='font-text'>faq</Link>
                              </div>
                        </div>
                        {/* click menu */}
                        <div className='flex items-center gap-3'>
                              <button className='login'>login</button>
                              <button className='py-4 md:hidden sm:block'>
                                    {
                                          isOpenNav ?
                                                <MdCloseFullscreen size={25} onClick={() => setIsOpenNav(!isOpenNav)} />
                                                :
                                                <RiMenu2Line size={25} onClick={() => setIsOpenNav(!isOpenNav)} />
                                    }
                              </button>
                        </div>
                  </nav>
                  {/* click menu mobile */}
                  <div className={` w-full absolute md:hidden bg-cyan-400 transition-all duration-300 top-14 py-14 ${isOpenNav ? 'left-0' : '-left-[1200px]'}`}>
                        <div className='flex items-center space-y-5 flex-col '>
                              <Link to={'/'} className='font-text'>home</Link>
                              <Link to={'/service'} className='font-text'>service</Link>
                              <Link to={'/about'} className='font-text'>about</Link>
                              <Link to={'/blog'} className='font-text'>blog</Link>
                              <Link to={'/contact'} className='font-text'>contact</Link>
                              <Link to={'/faq'} className='font-text'>faq</Link>
                        </div>
                  </div>
            </section>
      )
}

export default Navbar