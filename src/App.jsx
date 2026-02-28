import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import About from './Sections/About'
import Hero from './Sections/Hero'

import About2 from './Sections/About2'
import Contact from './Sections/Contact'
import Projects from './Sections/Projects'
import Testimonials from './Sections/Testimonials'

const App = () => {
  return (
    <div className='min-h-screen overflow-x-hidden'>
      {/* NavBar */}
      <Navbar/>
      <main>
        {/* Hero Section */}
        <Hero/>
           {/* About Section */}
           <About/>

           <About2/>

            {/* Projects Section */}
            <Projects/>
            <Testimonials/>


              {/* Contact Section */}
              <Contact/>

      </main>

      {/* Footer */}
      <Footer/>

    </div>
  )
}

export default App
