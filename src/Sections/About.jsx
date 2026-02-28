const About = () => {
  const skillsData = [
    'Html',
    'Css',
    'JavaScript',
    'React',
    'Node.js',
    'Express',
    'MongoDB',
    'Git',
    'Tailwind CSS',
  ]

  return (
    <>
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        .marquee-inner {
          animation: marqueeScroll 25s linear infinite;
        }
      `}</style>

      <div id='about' className='container px-6 py-10 mx-auto scroll-mt-20'>
        <div className='flex flex-col items-center gap-6 text-center'>
          <div>
            <p className='text-3xl font-bold'>Skills Section</p>
          </div>

          <div className='w-full mt-3 overflow-hidden'>
            <div className='flex gap-2 w-max marquee-inner'>
              {[...skillsData, ...skillsData].map((skill, index) => (
                <div key={index} className='relative p-[2px] mt-2 rounded-full overflow-hidden cursor-pointer group'>
                  <div className='absolute inset-0 animate-spin-slow bg-[conic-gradient(from_0deg,_#20B2A6,_transparent,_#20B2A6)]'></div>
                  <span className='relative z-10 inline-flex items-center px-4 py-2 text-sm font-medium text-gray-300 bg-gray-900 rounded-full whitespace-nowrap'>
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default About
