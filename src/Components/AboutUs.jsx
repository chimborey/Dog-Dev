import React from 'react'

const AboutUs = () => {
      return (
            <section className='w-full py-14 overflow-hidden'>
                  <main className='mt-12 container'>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6'>
                              {/* abuot-lerft-text */}
                              <div className='flex flex-col items-start justify-start space-y-5'>
                                    <h3 className='font-group' data-aos='fade-up' data-aos-delay='300'>about dog dev</h3>
                                    <p className='font-desc' data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti, ut cum dolor veritatis vel laborum tempore dicta alias nihil iure consequuntur at quam provident nam hic saepe inventore numquam incidunt corporis quidem reiciendis ipsa! Perspiciatis quidem rem deleniti, recusandae beatae corporis reprehenderit praesentium ipsa ullam similique consectetur non consequuntur. Officiis laudantium veniam accusantium illo pariatur at, possimus minima culpa excepturi fugiat labore odio nihil molestias optio id, quis eius.</p>
                                    <p className='font-desc' data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti, ut cum dolor veritatis vel laborum tempore dicta alias nihil iure consequuntur at quam provident nam hic saepe inventore numquam incidunt corporis quidem reiciendis ipsa! Perspiciatis quidem rem deleniti, recusandae beatae corporis reprehenderit praesentium ipsa ullam similique consectetur non consequuntur. Officiis laudantium veniam accusantium illo pariatur at, possimus minima culpa excepturi fugiat labore odio nihil molestias optio id, quis eius.</p>
                              </div>
                              {/* about-right-img */}
                              <div data-aos='fade-up' data-aos-delay='450'>
                                    <img src="https://www.allivet.com/blog/wp-content/uploads/2016/04/feeding-a-sick-cat-or-dog-730x487.jpg" alt="" className='w-full h-44 md:w-[490px] md:h-[390px] lg:w-[490px] lg:h-[390px] rounded-lg rotate-3 hover:scale-95 duration-300 hover:rotate-0 transition-all cursor-not-allowed service-shadow'/>
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default AboutUs