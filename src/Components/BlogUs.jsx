import React from 'react'

const BlogUs = () => {
  return (
    <section className='w-full py-14 overflow-hidden'>
      <main className='mt-12 container'>
        {/* blog-center */}
        <div className='flex justify-center items-center flex-col'>
          <h3 data-aos='zoom-in' data-aos-delay='300'  className='font-group'>what pet perents say</h3>
          <p  data-aos='zoom-in' data-aos-delay='600' className='font-desc'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti suscipit quisquam itaque odio. Accusantium dolores officia eos ad consequatur tempore eveniet? Itaque, dolorem, voluptas quae tenetur delectus ex nemo ullam facere suscipit magnam inventore expedita natus eaque labore molestiae similique laborum omnis sunt, accusamus assumenda maxime? Sequi.</p>
        </div>
        {/* blog-grid */}
        <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6 mt-9'>
          {/* grid01 */}
          <div data-aos='fade-up' data-aos-delay='300' className='w-full overflow-hidden service-shadow hover:scale-95 duration-300 transition-all bg-white rounded-lg cursor-not-allowed px-3 py-3'>
            <p className='font-desc'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente obcaecati atque fuga tempore aperiam non blanditiis. Dolor hic suscipit, blanditiis doloremque delectus deserunt iure quos animi laborum omnis cumque perferendis eius, aspernatur adipisci magni quam. Est exercitationem illum a esse, distinctio quo fuga tenetur, dolorum iusto labore, aspernatur placeat quasi dolores nisi similique quas eveniet ab.</p>
            <div className='ml-auto bottom-3 flex justify-end items-end text-right'>
              <span className='ml-auto text-lg text-orange-300 capitalize'>-anjali shama</span>
            </div>
          </div>
          {/* grid02 */}
          <div data-aos='fade-up' data-aos-delay='600' className='w-full overflow-hidden service-shadow hover:scale-95 duration-300 transition-all bg-white rounded-lg cursor-not-allowed px-3 py-3'>
            <p className='font-desc'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente obcaecati atque fuga tempore aperiam non blanditiis. Dolor hic suscipit, blanditiis doloremque delectus deserunt iure quos animi laborum omnis cumque perferendis eius, aspernatur adipisci magni quam. Est exercitationem illum a esse, distinctio quo fuga tenetur, dolorum iusto labore, aspernatur placeat quasi dolores nisi similique quas eveniet ab.</p>
            <div className='ml-auto bottom-3 flex justify-end items-end text-right'>
              <span className='ml-auto text-lg text-orange-300 capitalize'>-rehul desai</span>
            </div>
          </div>
          {/* grid03 */}
          <div data-aos='fade-up' data-aos-delay='900' className='w-full overflow-hidden service-shadow hover:scale-95 duration-300 transition-all bg-white rounded-lg cursor-not-allowed px-3 py-3'>
            <p className='font-desc'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente obcaecati atque fuga tempore aperiam non blanditiis. Dolor hic suscipit, blanditiis doloremque delectus deserunt iure quos animi laborum omnis cumque perferendis eius, aspernatur adipisci magni quam. Est exercitationem illum a esse, distinctio quo fuga tenetur, dolorum iusto labore, aspernatur placeat quasi dolores nisi similique quas eveniet ab.</p>
            <div className='ml-auto bottom-3 flex justify-end items-end text-right'>
              <span className='ml-auto text-lg text-orange-300 capitalize'>-sneha lyer</span>
            </div>
          </div>
          {/* grid04 */}
          <div data-aos='fade-up' data-aos-delay='1200' className='w-full overflow-hidden service-shadow hover:scale-95 duration-300 transition-all bg-white rounded-lg cursor-not-allowed px-3 py-3'>
            <p className='font-desc'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente obcaecati atque fuga tempore aperiam non blanditiis. Dolor hic suscipit, blanditiis doloremque delectus deserunt iure quos animi laborum omnis cumque perferendis eius, aspernatur adipisci magni quam. Est exercitationem illum a esse, distinctio quo fuga tenetur, dolorum iusto labore, aspernatur placeat quasi dolores nisi similique quas eveniet ab.</p>
            <div className='ml-auto bottom-3 flex justify-end items-end text-right'>
              <span className='ml-auto text-lg text-orange-300 capitalize'>-arhun patel</span>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default BlogUs