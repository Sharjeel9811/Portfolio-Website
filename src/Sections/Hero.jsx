import { ArrowRight, Github, Instagram, Linkedin } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';
import image_1 from '../assets/IMAGE_1.jpeg';

const Hero = () => {


  return (
    <section
      id='home'
      className='relative flex items-center min-h-screen pt-20 overflow-hidden'
    >
      {/* Background Image */}
      <img
        src={heroBg}
        alt=''
        aria-hidden='true'
        className='absolute inset-0 object-cover object-center w-full h-full scale-105 -z-20 brightness-90'
      />

      {/* Overlay */}
      <div className='absolute inset-0 -z-10 bg-black/40' />
      <div className='absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-black/40 to-black/70' />

      {/* Content */}
      <div className='container relative z-10 flex flex-col justify-center min-h-screen gap-32 px-6 py-10 mx-auto md:flex-row md:items-center'>

        {/* LEFT SIDE */}
        <div className='md:w-1/2'>

          {/* Badge */}
          <div className='flex items-center gap-2 px-4 py-2 mb-6 rounded-full w-fit bg-white/10 backdrop-blur-md'>
            <div className='relative flex items-center justify-center size-3.5'>
              <span className='absolute inline-flex w-full h-full rounded-full opacity-75 bg-primary animate-ping'></span>
              <span className='relative inline-flex rounded-full size-2 bg-primary'></span>
            </div>
            <span className='font-medium text-primary'>
              Full Stack Developer
            </span>
          </div>

          {/* Heading */}
          <h1 className='text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl'>
            Creating <span className='text-primary'>Digital Experiences</span>
            <br />
            With <span className='font-serif italic text-white'>Code and Design</span>
          </h1>

          {/* Description */}
          <p className='max-w-xl mt-6 text-base text-gray-300 sm:text-lg md:text-[15px]'>
            MERN Stack Developer crafting fast, scalable, and user-focused web
            applications. I transform ideas into powerful full-stack solutions
            with clean architecture, optimized performance, and modern UI design.
          </p>

          {/* Buttons */}
          <div className='flex flex-col w-full gap-4 mt-8 sm:flex-row sm:w-auto'>

            {/* Contact Button */}
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className='flex items-center justify-center w-full gap-2 px-6 py-3 text-base font-medium text-white transition-all duration-300 rounded-full sm:w-auto sm:text-lg bg-primary hover:bg-primary/90 hover:scale-105 active:scale-95'
            >
              Contact Me
              <ArrowRight size={16} />
            </button>

            {/* Download CV Button */}
            <a
              href='/Sharjeel___CV(1).docx'
              download
              className='relative w-full sm:w-auto p-[2px] rounded-full overflow-hidden group'
            >
              {/* Animated Border */}
              <div className='absolute inset-0 animate-spin-slow bg-[conic-gradient(from_0deg,_#20B2A6,_transparent,_#20B2A6)]'></div>

              <button className='relative z-10 w-full px-6 py-3 text-base font-medium text-white bg-gray-900 rounded-full pointer-events-none sm:w-auto sm:text-lg'>
                Download CV
              </button>
            </a>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className='flex flex-col items-center md:w-1/2'>

          {/* Image */}
          <img
            src={image_1}
            alt='Hero'
            className='object-cover w-full max-w-sm shadow-2xl rounded-xl md:max-w-md'
          />

          {/* Social */}
          <div className='flex items-center gap-4 px-4 py-2 mt-8 text-sm rounded-full bg-white/10 backdrop-blur-md'>
            <span className='text-primary'>Follow Me:</span>
<a href="https://www.instagram.com/___iykuyk.___/" target="_blank" rel="noopener noreferrer
">
 <Instagram size={18} className='text-gray-300 transition-colors duration-200 cursor-pointer hover:text-primary' />
</a>

            <Linkedin size={18} className='text-gray-300 transition-colors duration-200 cursor-pointer hover:text-primary' />
            <a
              href='https://github.com/Sharjeel9811'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Open GitHub profile'
            >
              <Github size={18} className='text-gray-300 transition-colors duration-200 cursor-pointer hover:text-primary' />
            </a>
          </div>




        </div>


      </div>


    </section>
  )
}

export default Hero
