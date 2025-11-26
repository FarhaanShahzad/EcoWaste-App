import React from 'react'
import { FaTrashAlt } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { FaArrowTrendDown } from "react-icons/fa6";
import { MdRecycling } from "react-icons/md";

const Dashboard = () => {
  return (
    <>
      <div className="p-6 bg-gray-50 min-h-screen">
        <h1 className='text-3xl font-semibold mb-6 text-gray-700'>Dashboard</h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
          
          <div className='bg-white shadow-md rounded-xl p-5 flex flex-col items-center gap-2 border border-gray-200 hover:shadow-lg transition'>
            <span className='text-green-600 text-3xl'>
              <FaTrashAlt />
            </span>
            <p className='text-lg font-medium text-gray-600'>Total Waste Collected</p>
            <p className='text-xl font-bold text-gray-800'>2,450 Kg</p>
          </div>

          <div className='bg-white shadow-md rounded-xl p-5 flex flex-col items-center gap-2 border border-gray-200 hover:shadow-lg transition'>
            <span className='text-blue-600 text-3xl'>
              <SlCalender />
            </span>
            <p className='text-lg font-medium text-gray-600'>Next Collection</p>
            <p className='text-xl font-bold text-gray-800'>Tomorrow</p>
          </div>

          <div className='bg-white shadow-md rounded-xl p-5 flex flex-col items-center gap-2 border border-gray-200 hover:shadow-lg transition'>
            <span className='text-orange-600 text-3xl'>
              <FaArrowTrendDown />
            </span>
            <p className='text-lg font-medium text-gray-600'>Waste Reduced</p>
            <p className='text-xl font-bold text-gray-800'>16%</p>
          </div>

          <div className='bg-white shadow-md rounded-xl p-5 flex flex-col items-center gap-2 border border-gray-200 hover:shadow-lg transition'>
            <span className='text-purple-600 text-3xl'>
              <MdRecycling />
            </span>
            <p className='text-lg font-medium text-gray-600'>Recycling Score</p>
            <p className='text-xl font-bold text-gray-800'>87/100</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className='mt-10'>
          <h2 className='text-2xl font-semibold text-gray-700 mb-4'>Recent Activity</h2>

          <div className='bg-white shadow-md rounded-lg p-5 border border-gray-200'>
            <ul className='space-y-4'>
              <li className='flex items-center justify-between border-b pb-2'>
                <span className='text-gray-700 flex items-center gap-2 text-sm'>
                  🗑 Waste pickup completed
                </span>
                <span className='text-gray-500 text-xs'>Today · 8:45 AM</span>
              </li>

              <li className='flex items-center justify-between border-b pb-2'>
                <span className='text-gray-700 flex items-center gap-2 text-sm'>
                  ♻ 3 Kg recyclables processed
                </span>
                <span className='text-gray-500 text-xs'>Yesterday · 5:20 PM</span>
              </li>

              <li className='flex items-center justify-between'>
                <span className='text-gray-700 flex items-center gap-2 text-sm'>
                  📍 Collection zone updated
                </span>
                <span className='text-gray-500 text-xs'>2 days ago</span>
              </li>
            </ul>
          </div>
        </div>
        
      </div>
    </>
  )
}

export default Dashboard;
