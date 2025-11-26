import React from 'react'

const Recycling = () => {
  return (
    <>
      <h1 className='text-3xl font-bold text-center mt-6 text-green-700'>♻ Recycling Guide</h1>

      <div className='bg-green-100 p-4 rounded-lg mt-4 shadow-sm text-gray-700'>
        <p>
          Proper recycling helps reduce landfill waste and conserves natural resources.
          Follow this guide to recycle correctly.
        </p>
      </div>

      {/* Recycling Category Cards */}

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mt-8 px-4'>
        {/* Paper */}
        <div className='border p-4 rounded-lg shadow-md hover:shadow-lg transition bg-white'>
          <span className='text-3xl'>📄</span>
          <h2 className='text-xl font-semibold mt-2 text-green-600'>Paper & Cardboard</h2>
          <ul className='list-disc ml-5 mt-2 text-gray-600'>
            <li>Newspapers</li>
            <li>Magazines</li>
            <li>Cardboard</li>
            <li>Office Paper</li>
            <li>Envelopes</li>
          </ul>
          <p className='mt-3 text-sm text-gray-500'>📌 Keep dry and flatten boxes to save space.</p>
        </div>

        {/* Plastics */}
        <div className='border p-4 rounded-lg shadow-md hover:shadow-lg transition bg-white'>
          <span className='text-3xl'>🧴</span>
          <h2 className='text-xl font-semibold mt-2 text-green-600'>Plastics</h2>
          <ul className='list-disc ml-5 mt-2 text-gray-600'>
            <li>Plastic bottles</li>
            <li>Containers</li>
            <li>Bags</li>
            <li>Packaging</li>
          </ul>
          <p className='mt-3 text-sm text-gray-500'>📌 Rinse containers before recycling. Check recycling symbols.</p>
        </div>

        {/* Organic Waste */}
        <div className='border p-4 rounded-lg shadow-md hover:shadow-lg transition bg-white'>
          <span className='text-3xl'>🌱</span>
          <h2 className='text-xl font-semibold mt-2 text-green-600'>Organic Waste</h2>
          <ul className='list-disc ml-5 mt-2 text-gray-600'>
            <li>Food scraps</li>
            <li>Garden waste</li>
            <li>Coffee grounds</li>
            <li>Tea bags</li>
            <li>Meat bones</li>
          </ul>
          <p className='mt-3 text-sm text-gray-500'>📌 Use compostable bags.</p>
        </div>

        {/* Hazardous */}
        <div className='border p-4 rounded-lg shadow-md hover:shadow-lg transition bg-white'>
          <span className='text-3xl'>⚠️</span>
          <h2 className='text-xl font-semibold mt-2 text-green-600'>Hazardous Materials</h2>
          <ul className='list-disc ml-5 mt-2 text-gray-600'>
            <li>Paints</li>
            <li>Batteries</li>
            <li>Chemicals</li>
            <li>Medical Waste</li>
            <li>Electronics</li>
          </ul>
          <p className='mt-3 text-sm text-gray-500'>📌 Dispose at approved hazardous recycling centers.</p>
        </div>
      </div>

      {/* Not Recyclable Section */}

      <div className='mt-10 p-5 bg-red-100 rounded-lg shadow-sm'>
        <h2 className='text-2xl font-semibold text-red-700'>🚫 What NOT to Recycle</h2>

        <div className='mt-4 space-y-3'>
          <div>
            <h3 className='font-semibold text-gray-700'>Contaminated Items</h3>
            <p className='text-gray-600'>Food-soiled paper, greasy pizza boxes</p>
          </div>

          <div>
            <h3 className='font-semibold text-gray-700'>Soft Plastics</h3>
            <p className='text-gray-600'>Plastic films, bubble wrap, chip bags</p>
          </div>

          <div>
            <h3 className='font-semibold text-gray-700'>Mixed Materials</h3>
            <p className='text-gray-600'>Tetra packs, laminated paper</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Recycling;
