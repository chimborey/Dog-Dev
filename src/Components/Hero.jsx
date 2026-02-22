import React from 'react'
import H1 from '../assets/h1.jpg'
const Hero = () => {
  return (
    <section className='w-full overflow-hidden py-14 '>
      <main className='mt-12 container'>
            {/* hero-center */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6'>
                  {/* hero-left-text */}
                  <div className='flex justify-center items-start flex-col overflow-hidden'>
                        <span className='span-group' data-aos='fade-right' data-aos-delay='300'>| trusted pet care, tailored with love</span>
                        <h3 className='font-hero' data-aos='fade-right' data-aos-delay='600'>your <span className='text-orange-500'>pet</span> deserves <br /> the best family.</h3>
                        <div className='grid lg:grid-cols-2 grid-cols-1 gap-4' data-aos='fade-right' data-aos-delay='900'>
                              <button className='btn-hero'>make a reservation</button>
                              <button className='btn'>about more</button>
                        </div>
                  </div>
                  {/* hero-right-img */}
                  <div className='mx-auto' data-aos='fade-left' data-aos-delay='450'>
                        <img src={H1} alt=""  className='lg:w-[490px] hero-animation lg:h-[490px] rounded-full w-[330px] h-[330px]  sm:w-[430px] sm:h-[430px] md:w-[350px] md:h-[350px]'/>
                  </div>
            </div>
      </main>
    </section>
  )
}

export default Hero