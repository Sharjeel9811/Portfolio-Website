import { Mail, MapPin, Phone } from 'lucide-react'

const Contact = () => {
  return (
    <div id='contact' className='container px-6 py-20 mx-auto scroll-mt-20'>
      {/* Header */}
      <div className='max-w-3xl mx-auto mb-16 text-center'>
        <div className='inline-block px-4 py-2 mb-4 text-sm font-semibold border rounded-full bg-primary/10 text-primary border-primary/20'>
          Get In Touch
        </div>
        <h1 className='mb-4 text-4xl font-bold md:text-5xl'>Let's Work Together</h1>
        <div className='w-12 h-1 mx-auto mb-6 rounded-full bg-primary'></div>
        <p className='text-lg leading-relaxed text-gray-300'>
          Have a project in mind? Let's discuss how we can bring your ideas to life with cutting-edge technology and creative solutions.
        </p>
      </div>

      <div className='grid max-w-6xl grid-cols-1 gap-12 mx-auto lg:grid-cols-2'>
        {/* Contact Info */}
        <div className='space-y-8'>
          <h2 className='mb-6 text-2xl font-bold'>Contact Information</h2>

          <div className='flex items-start gap-4 p-4 transition-colors duration-300 border rounded-lg bg-secondary/50 border-border/30 hover:border-primary/50'>
            <div className='p-3 rounded-full bg-primary/10 text-primary'>
              <Mail size={24} />
            </div>
            <div>
              <h3 className='mb-1 font-semibold'>Email</h3>
              <p className='text-gray-400'>sharjeeladnan33@gmail.com</p>
            </div>
          </div>

          <div className='flex items-start gap-4 p-4 transition-colors duration-300 border rounded-lg bg-secondary/50 border-border/30 hover:border-primary/50'>
            <div className='p-3 rounded-full bg-primary/10 text-primary'>
              <Phone size={24} />
            </div>
            <div>
              <h3 className='mb-1 font-semibold'>Phone</h3>
              <p className='text-gray-400'>+92(3305126983)</p>
            </div>
          </div>

          <div className='flex items-start gap-4 p-4 transition-colors duration-300 border rounded-lg bg-secondary/50 border-border/30 hover:border-primary/50'>
            <div className='p-3 rounded-full bg-primary/10 text-primary'>
              <MapPin size={24} />
            </div>
            <div>
              <h3 className='mb-1 font-semibold'>Location</h3>
              <p className='text-gray-400'>Islamabad,Pakistan</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className='flex flex-col gap-6 p-8 border rounded-xl bg-secondary/30 border-border/30'>
          <div>
            <label className='block mb-2 text-sm font-medium text-gray-300' htmlFor='name'>Your Name</label>
            <input
              className='w-full px-4 py-3 transition-colors border rounded-lg outline-none bg-background border-border/50 focus:border-primary text-foreground'
              type='text'
              id='name'
              required
            />
          </div>

          <div>
            <label className='block mb-2 text-sm font-medium text-gray-300' htmlFor='email'>Your Email</label>
            <input
              className='w-full px-4 py-3 transition-colors border rounded-lg outline-none bg-background border-border/50 focus:border-primary text-foreground'
              type='email'
              id='email'
              required
            />
          </div>

          <div>
            <label className='block mb-2 text-sm font-medium text-gray-300' htmlFor='message'>Message</label>
            <textarea
              className='w-full h-40 px-4 py-3 transition-colors border rounded-lg outline-none resize-none bg-background border-border/50 focus:border-primary text-foreground'
              id='message'
              required
            ></textarea>
          </div>

          <button
            type='submit'
            className='w-full px-6 py-3 font-semibold text-white transition-all duration-300 rounded-lg bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 hover:shadow-lg hover:shadow-primary/20'
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contact

