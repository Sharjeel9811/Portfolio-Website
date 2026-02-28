import { Menu, X } from "lucide-react"
import { useState } from "react"

const navlinks = [
  { href: "#about", label: "About" },

  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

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
    <header className="fixed top-0 left-0 right-0 z-50 py-4 border-b bg-background/80 backdrop-blur-md border-border/50">
      <nav className="container px-6 mx-auto">
        <div className="flex items-center justify-between">
          <a href="#" className="text-xl font-bold transition-colors duration-150 hover:text-primary">
            PM <span className="text-primary">.</span>
          </a>

          <div className="items-center hidden gap-6 px-4 py-3 glass md:flex">
            {navlinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="transition-all duration-150 rounded-full cursor-pointer text-muted-foreground hover:text-foreground hover:scale-105"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="items-center hidden px-3 py-2 text-sm transition-all duration-150 rounded-md md:block bg-primary text-primary-foreground hover:scale-105 cursor-pointer"
          >
            Contact Me
          </button>

          <button
            type="button"
            className="p-2 rounded-md md:hidden text-foreground hover:bg-secondary/70"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen && (
          <div className="pt-3 md:hidden animate-fade-in">
            <div className="flex flex-col gap-2 p-3 border rounded-xl bg-secondary/90 border-border">
              {navlinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 rounded-md cursor-pointer text-muted-foreground hover:text-foreground hover:bg-background/60"
                  onClick={(e) => {
                    handleSmoothScroll(e, link.href)
                    setIsOpen(false)
                  }}
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  setIsOpen(false)
                }}
                className="w-full px-3 py-2 mt-1 text-sm rounded-md bg-primary text-primary-foreground cursor-pointer"
              >
                Contact Me
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
