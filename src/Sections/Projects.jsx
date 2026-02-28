import { ExternalLink } from 'lucide-react'
import image1 from '../assets/projects/Image 1.png'
import image from '../assets/projects/image.png'
import image2 from '../assets/projects/image2.png'
import image3 from '../assets/projects/image3.png'

const Projects = () => {

  const projectsData = [
    {
      image: image,
      title: 'AI Background Remover',
      description: 'Ai background remover using React and Node.js. This project allows users to upload images and removes the background using AI algorithms, providing a seamless experience for creating transparent backgrounds.',
      tags: ['React', 'Node.js', 'AI','Clerk'],
      category: 'Full Stack'
    },
    {
      image: image1,
      title: 'E-commerce Platform',
      description: 'E-commerce website built with the MERN stack. This project features a user-friendly interface, secure authentication, and a robust backend to manage products, orders, and user data efficiently.',
      tags: ['MERN', 'MongoDB', 'Payment'],
      category: 'E-commerce'
    }
    ,{
      image: image2,
      title: 'AI Resume Builder',
      description: 'An AI-powered resume builder that helps users create professional resumes quickly. The application uses natural language processing to analyze user input and generate well-structured resumes with customizable templates.',
      tags: ['React', 'AI', 'Tailwind CSS'],
      category: 'AI Tools'
    },
    {
      image: image3,
      title: 'Agency Ai',
      description: 'Agency Ai is a comprehensive platform designed to streamline the operations of digital agencies. It offers features such as project management, client collaboration, and AI-driven insights to enhance productivity and client satisfaction.',
      tags: ['JavaScript', 'API Integration', 'Responsive Design'],
      category: 'SaaS'
    }
  ]

  return (
    <div id='projects' className='container min-h-screen px-6 py-20 mx-auto scroll-mt-20 bg-gradient-to-b from-transparent to-black/20'>
      {/* Header Section */}
      <div className='max-w-3xl mx-auto mb-16'>
        <div className='inline-block px-4 py-2 mb-4 text-sm font-semibold border rounded-full bg-primary/10 text-primary border-primary/20'>
          Portfolio
        </div>
        <h1 className='mb-4 text-4xl font-bold text-center md:text-5xl'>Showcase of Work</h1>
        <div className='w-12 h-1 mx-auto mb-6 rounded-full bg-primary'></div>
        <p className='max-w-2xl mx-auto text-lg leading-relaxed text-center text-gray-300'>
          Explore my latest productions showcasing expertise in full-stack development, UI/UX design, and innovative problem-solving. Each project represents a commitment to quality and excellence.
        </p>
      </div>

      {/* Projects Grid */}
      <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12'>
        {projectsData.map((project, index) => (
          <div
            key={index}
            className='flex flex-col h-full overflow-hidden transition-all duration-500 border cursor-pointer group rounded-xl bg-gradient-to-br from-secondary/40 to-secondary/20 border-border/30 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20'
          >
            {/* Image Container */}
            <div className='relative h-40 overflow-hidden md:h-48 bg-black/40'>
              <img
                src={project.image}
                alt={project.title}
                className='object-cover w-full h-full transition-transform duration-500 group-hover:scale-110'
              />
              <div className='absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-100'></div>
            </div>

            {/* Content Container */}
            <div className='flex flex-col flex-grow p-4 md:p-5'>
              {/* Category Badge */}
              <div className='mb-3'>
                <span className='inline-block px-3 py-1 text-xs font-semibold tracking-wide uppercase border rounded-full bg-primary/15 text-primary border-primary/30'>
                  {project.category}
                </span>
              </div>

              {/* Title */}
              <h2 className='mb-2 text-lg font-bold transition-colors duration-300 md:text-xl text-foreground group-hover:text-primary'>
                {project.title}
              </h2>

              {/* Description */}
              <p className='flex-grow mb-3 text-xs leading-relaxed text-gray-400 md:text-sm'>
                {project.description}
              </p>

              {/* Tags */}
              <div className='flex flex-wrap gap-1.5 mb-4'>
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className='px-3 py-1.5 text-xs font-medium rounded-lg bg-white/5 text-gray-300 border border-white/10 hover:bg-primary/20 hover:text-primary hover:border-primary/50 transition-colors duration-200'
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA Button */}
              <button className='inline-flex items-center justify-center w-full gap-2 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 rounded-lg bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 group/btn hover:gap-3'>
                View Project
                <ExternalLink size={16} className='transition-transform duration-300 group-hover/btn:translate-x-1' />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
