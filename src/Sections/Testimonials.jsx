
const Testimonials = () => {
  const testimonials = [
        { id: 1, text: "If you're using Tailwind CSS, PrebuiltUI is a must have. It dramatically speeds up development while keeping the UI clean and modern.", name: "Alex Morgan", role: "Founder - Lumens", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200"},
        { id: 2, text: "PrebuiltUI has completely changed how I build interfaces. Most recommended components and templates.", name: "Sarah Collins", role: "Tech Lead - You Inc.", image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200" },
        { id: 3, text: "PrebuiltUI templates are the most useful product for UI engineers. Saving me hours on every saas project.", name: "Emily Carter", role: "UI Engineer - Meta", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200" },
        { id: 4, text: "PrebuiltUI allows me to focus on building features instead of writing CSS. Everything looks premium right out of the box.", name: "Ryan Collins", role: "Co-founder - Unique", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200" }
    ];
  return (
    <div>
 <style>
                {`
                    @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");
                    * {
                        font-family: "Poppins", sans-serif;
                    }
                `}
            </style>

            <section id='testimonials' className="flex items-center justify-center px-4 py-16 bg-neutral-950 md:px-8 scroll-mt-20">
                <div className="w-full max-w-6xl">
                    <div className="mb-12">
                        <h1 className="mb-4 text-4xl font-medium text-center text-white md:text-start">Our Testimonials</h1>
                        <p className="max-w-md mx-auto text-center text-white text-sm/6 md:text-start md:mx-0">See what our customers are saying as they build and launch projects at lightning speed.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {testimonials.map((testimonial, index) => (
                            <div key={testimonial.id} className={`border border-neutral-800 rounded-2xl p-6 hover:border-neutral-700 transition-colors
                                ${index === 0 ? 'md:col-span-2' :
                                    index === 1 ? 'md:col-span-1' :
                                        index === 2 ? 'md:col-span-1' :
                                            'md:col-span-2'
                                }`}
                            >

                                <div className="flex mb-4">
                                    {Array(5).fill(0).map((_, i) => (
                                        <svg key={i} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star text-transparent fill-[#FF8F20]" aria-hidden="true">
                                            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                                        </svg>
                                    ))}
                                </div>

                                <p className={`text-neutral-300 text-sm leading-relaxed ${index === 0 || index === 3 ? 'max-w-xl mb-14' : 'mb-8'}`}>
                                    {testimonial.text}
                                </p>

                                <div className="flex items-center gap-3">
                                    <img src={testimonial.image} alt={testimonial.name} className="object-cover w-12 h-12 rounded-full" />
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-sm font-medium text-neutral-300">
                                            {testimonial.name}
                                        </h3>
                                        <p className="text-sm text-neutral-500">
                                            {testimonial.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
    </div>
  )
}

export default Testimonials
