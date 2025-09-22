// src/app/components/Hero.tsx
import Image from 'next/image'

const Hero = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center gap-10 py-12">
      <div className="md:w-1/2">
        <h1 className="text-4xl font-bold mb-4">Your Health, Our Priority</h1>
        <p className="text-lg text-gray-600 mb-6">
          Trusted healthcare professionals, modern technology, and compassionate care — all in one place.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
          Book Appointment
        </button>
      </div>
      <div className="md:w-1/2">
        <Image
          src="/doctor.jpg"
          alt="Doctor"
          width={500}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  )
}

export default Hero
