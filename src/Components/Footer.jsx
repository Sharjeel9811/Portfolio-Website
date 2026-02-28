import { Github, Instagram, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' }
  ]

  const handleSmoothScroll = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className='bg-secondary/30 border-t border-border/30'>
      <div className='container px-6 py-12 mx-auto'>
        {/* Top Section */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-8'>
          {/* Brand */}
          <div>
            <h3 className='text-2xl font-bold mb-4'>
              PM <span className='text-primary'>.</span>
            </h3>
            <p className='text-gray-400 text-sm leading-relaxed max-w-xs'>
              Full Stack Developer creating innovative digital experiences with modern technologies and clean code.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className='text-lg font-semibold mb-4'>Quick Links</h4>
            <ul className='space-y-2'>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className='text-gray-400 hover:text-primary transition-colors duration-200 text-sm cursor-pointer'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className='text-lg font-semibold mb-4'>Connect</h4>
            <div className='flex gap-4'>
              <a
                href='https://github.com/Sharjeel9811'
                target='_blank'
                rel='noopener noreferrer'
                className='p-3 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-all duration-200 group'
                aria-label='GitHub'
              >
                <Github size={20} className='text-gray-400 group-hover:text-primary transition-colors' />
              </a>
              <a
                href='https://www.instagram.com/___iykuyk.___/'
                target='_blank'
                rel='noopener noreferrer'
                className='p-3 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-all duration-200 group'
                aria-label='Instagram'
              >
                <Instagram size={20} className='text-gray-400 group-hover:text-primary transition-colors' />
              </a>
              <a
                href='#'
                className='p-3 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-all duration-200 group'
                aria-label='LinkedIn'
              >
                <Linkedin size={20} className='text-gray-400 group-hover:text-primary transition-colors' />
              </a>
              <a
                href='mailto:your.email@example.com'
                className='p-3 rounded-full bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/50 transition-all duration-200 group'
                aria-label='Email'
              >
                <Mail size={20} className='text-gray-400 group-hover:text-primary transition-colors' />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className='pt-8 border-t border-border/30'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
            <p className='text-gray-400 text-sm text-center md:text-left'>
              © {currentYear} PM. All rights reserved.
            </p>
            <p className='text-gray-400 text-sm text-center md:text-right'>
              Built with ❤️ using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
