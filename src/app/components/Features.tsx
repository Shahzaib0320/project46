// src/app/components/Features.tsx
import Image from 'next/image'

const features = [
  {
    title: '24/7 Emergency',
    image: '/doctor.jpg',
    desc: 'Always available to handle urgent cases with top professionals.',
  },
  {
    title: 'Specialist Doctors',
    image: '/doctor.jpg',
    desc: 'Access to qualified and experienced specialists in every field.',
  },
  {
    title: 'Modern Equipment',
    image: '/doctor.jpg',
    desc: 'State-of-the-art medical equipment for accurate diagnosis.',
  },
]

const Features = () => {
  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="bg-white shadow-md rounded-lg p-4">
            <Image
              src={f.image}
              alt={f.title}
              width={400}
              height={250}
              className="rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
