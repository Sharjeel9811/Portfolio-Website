import { Code2, Lightbulb, PersonStanding, Rocket } from 'lucide-react'

const About2 = () => {
  const highlights = [
    {
      icon:<Code2/>,
      title:"Clean Code",
      description:"I write clean, maintainable code that follows best practices and design patterns."
    },
     {
      icon:<Rocket/>,
      title:"Performance",
      description:"I optimize web applications for speed and efficiency, ensuring a smooth user experience."
    },
     {
      icon:<PersonStanding/>,
      title:"Collaboration",
      description:"I work closely with clients and teams to understand requirements and deliver solutions that exceed expectations."
    }
    , {
      icon:<Lightbulb/>,
      title:"Innovations",
      description:"I stay updated with the latest technologies and trends to bring innovative solutions to every project."
    }


  ]
  return (
    <div className='container px-6 py-16 mx-auto scroll-mt-20' id='about2'>
      <h2 className='text-3xl font-semibold text-center'>Why Choose Me?</h2>
      <p className='max-w-xl mx-auto mt-4 text-sm text-center text-gray-300 md:text-[15px] italic'>
        I am a passionate and dedicated MERN Stack Developer with a strong
        commitment to delivering high-quality web applications. With a focus on
        clean code, performance optimization, and user-centric design, I strive
        to create seamless digital experiences that exceed client expectations.
      </p>

      <div className='grid grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-4'>
        {highlights.map((item,index)=>(
          <div key={index} className='flex flex-col items-center gap-4 p-6 text-center transition-all duration-300 bg-gray-900 rounded-lg cursor-pointer bg-secondary/90 hover:ring-2 ring-primary md:ml-1'>
            <div className='p-3 rounded-full text-primary bg-primary/10'>
              {item.icon}
            </div>
            <h3 className='text-lg font-medium'>{item.title}</h3>
            <p className='text-sm text-gray-300'>{item.description}</p>
          </div>
        ))}
      </div>


    </div>
  )
}

export default About2
