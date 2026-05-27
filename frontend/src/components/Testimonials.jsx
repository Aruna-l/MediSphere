import React from 'react'

const Testimonials = () => {

  const reviews = [
    {
      name: "Rahul Sharma",
      review: "MediSphere made booking appointments extremely easy and fast.",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      name: "Priya Verma",
      review: "Very clean interface and smooth experience with doctors.",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      name: "Arjun Patel",
      review: "The appointment reminders and dashboard are very helpful.",
      rating: "⭐⭐⭐⭐"
    }
  ]

  return (
    <div className='my-20'>
      <div className='text-center text-3xl font-medium text-gray-800'>
        <p>What Our Patients Say</p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-10'>
        {reviews.map((item, index) => (
          <div key={index} className='border rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 bg-white'>
            <p className='text-yellow-500 text-lg'>{item.rating}</p>
            <p className='text-gray-600 mt-4'>" {item.review} "</p>
            <p className='text-primary font-semibold mt-4'>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials