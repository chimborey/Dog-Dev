import React from 'react'
import { FaUserDoctor } from "react-icons/fa6"
import { TbTruckDelivery } from "react-icons/tb";;
import { BiHappy } from "react-icons/bi";
import { AiOutlineSafetyCertificate } from "react-icons/ai";
const ServicesUs = () => {
      return (
            <section className='w-full py-14 overflow-hidden'>
                  <main className='mt-12 container'>
                        {/* services-center */}
                        <div className='flex flex-col justify-center items-center'>
                              <h3 className='font-group' data-aos='zoom-in' data-aos-delay='300'>why chosse dog dev</h3>
                              <p className='font-desc' data-aos='zoom-in' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic repellendus totam error, odit est rerum commodi exercitationem, reprehenderit dolores, nobis quisquam? Dignissimos facere labore ipsum fugit odio consequuntur numquam? Quia odit, at consectetur obcaecati, commodi, porro nulla suscipit expedita odio numquam ut asperiores quasi ipsum voluptates nemo.</p>
                        </div>
                        {/* serivces-group */}
                        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-7'>
                              {/* gride01 */}
                              <div className='overflow-hidden w-full flex service-shadow cursor-pointer rounded-lg justify-between items-center flex-col space-y-4 py-4 bg-white px-4' data-aos='fade-up' data-aos-delay='450'>
                                    <FaUserDoctor className='w-12 h-12 rounded-full bg-orange-200 px-2 py-2 text-orange-900' />
                                    <h3 className='span-group'>certified pets</h3>
                                    <p className='font-desc'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero blanditiis, animi accusamus sed voluptatem magnam, deleniti obcaecati fuga accusantium suscipit porro vitae tempora repellat molestias saepe doloremque hic minima. Minus, reprehenderit nobis. Facilis blanditiis iste repellat, ad, optio, ab est cumque consectetur incidunt et praesentium suscipit alias?</p>
                              </div>
                              {/* gride02 */}
                              <div className='overflow-hidden w-full flex service-shadow cursor-pointer rounded-lg justify-between items-center flex-col space-y-4 py-4 bg-white px-4' data-aos='fade-up' data-aos-delay='900'>
                                    <BiHappy className='w-12 h-12 rounded-full bg-orange-200 px-2 py-2 text-orange-900' />
                                    <h3 className='span-group'>5000+ hapy pets</h3>
                                    <p className='font-desc'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero blanditiis, animi accusamus sed voluptatem magnam, deleniti obcaecati fuga accusantium suscipit porro vitae tempora repellat molestias saepe doloremque hic minima. Minus, reprehenderit nobis. Facilis blanditiis iste repellat, ad, optio, ab est cumque consectetur incidunt et praesentium suscipit alias?</p>
                              </div>
                              {/* gride03 */}
                              <div className='overflow-hidden w-full flex service-shadow cursor-pointer rounded-lg justify-between items-center flex-col space-y-4 py-4 bg-white px-4' data-aos='fade-up' data-aos-delay='1350'>
                                    <TbTruckDelivery className='w-12 h-12 rounded-full bg-orange-200 px-2 py-2 text-orange-900' />
                                    <h3 className='span-group'>fast & rreliable deleivery</h3>
                                    <p className='font-desc'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero blanditiis, animi accusamus sed voluptatem magnam, deleniti obcaecati fuga accusantium suscipit porro vitae tempora repellat molestias saepe doloremque hic minima. Minus, reprehenderit nobis. Facilis blanditiis iste repellat, ad, optio, ab est cumque consectetur incidunt et praesentium suscipit alias?</p>
                              </div>
                              {/* gride04 */}
                              <div className='overflow-hidden w-full flex service-shadow cursor-pointer rounded-lg justify-between items-center flex-col space-y-4 py-4 bg-white px-4' data-aos='fade-up' data-aos-delay='1800'>
                                    <AiOutlineSafetyCertificate className='w-12 h-12 rounded-full bg-orange-200 px-2 py-2 text-orange-900' />
                                    <h3 className='span-group'>safe & vertified services</h3>
                                    <p className='font-desc'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero blanditiis, animi accusamus sed voluptatem magnam, deleniti obcaecati fuga accusantium suscipit porro vitae tempora repellat molestias saepe doloremque hic minima. Minus, reprehenderit nobis. Facilis blanditiis iste repellat, ad, optio, ab est cumque consectetur incidunt et praesentium suscipit alias?</p>
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default ServicesUs