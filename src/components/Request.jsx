import React, { useState } from 'react'

const Request = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    notes: "",
    wasteType: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      phone: "",
      address: "",
      date: "",
      notes: "",
      wasteType: "",
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6 flex flex-col items-center">
      <h1 className="text-3xl font-semibold text-gray-700 mb-8">Request Waste Pickup</h1>

      {submitted && (
        <p className="bg-green-100 text-green-700 p-4 rounded-lg w-full max-w-lg text-center mb-5 font-medium">
          ✔ Request Submitted Successfully!
        </p>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md rounded-xl w-full max-w-lg border border-gray-200 space-y-4">
        <div>
          <label className="block font-medium text-gray-600 mb-1">Full Name *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter your full name" className="w-full border rounded-lg p-2 focus:ring focus:border-green-400 outline-none" />
        </div>

        <div>
          <label className="block font-medium text-gray-600 mb-1">Phone Number *</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Enter phone number" className="w-full border rounded-lg p-2 focus:ring focus:border-green-400 outline-none" />
        </div>

        <div>
          <label className="block font-medium text-gray-600 mb-1">Pickup Address *</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} required placeholder="Enter pickup location" className="w-full border rounded-lg p-2 focus:ring focus:border-green-400 outline-none" />
        </div>

        <div>
          <label className="block font-medium text-gray-600 mb-1">Preferred Date *</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full border rounded-lg p-2 focus:ring focus:border-green-400 outline-none" />
        </div>

        <div>
          <label className="block font-medium text-gray-600 mb-1">Additional Notes</label>
          <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="Any details?" className="w-full border rounded-lg p-2 h-20 resize-none focus:ring focus:border-green-400 outline-none" />
        </div>

        <div>
          <label className="block font-medium text-gray-600 mb-1">Waste Type *</label>
          <select name="wasteType" value={formData.wasteType} onChange={handleChange} required className="w-full border rounded-lg p-2 focus:ring focus:border-green-400 outline-none">
            <option value="">Select Type</option>
            <option value="General Waste">General Waste</option>
            <option value="Recyclables">Recyclables</option>
            <option value="Organic Waste">Organic Waste</option>
            <option value="Bulk Items">Bulk Items</option>
            <option value="Hazardous Waste">Hazardous Waste</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-medium text-lg">
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default Request;
