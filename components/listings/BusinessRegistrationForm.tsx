"use client";

import { useState } from "react";

export default function BusinessRegistrationForm() {
  const [formData, setFormData] = useState({
    businessName: "",
    category: "",
    description: "",
    phone: "",
    email: "",
    province: "",
    city: "",
    address: "",
    website: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-8"
    >
      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block mb-2 font-medium">
            Business Name
          </label>
          <input
            type="text"
            name="businessName"
            value={formData.businessName}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          >
            <option value="">Select Category</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Accommodation">Accommodation</option>
            <option value="Plumber">Plumber</option>
            <option value="Electrician">Electrician</option>
            <option value="Salon">Salon</option>
            <option value="Mechanic">Mechanic</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Phone Number
          </label>

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Province
          </label>

          <input
            type="text"
            name="province"
            value={formData.province}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            City
          </label>

          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

      </div>

      <div className="mt-6">
        <label className="block mb-2 font-medium">
          Business Address
        </label>

        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      <div className="mt-6">
        <label className="block mb-2 font-medium">
          Website (Optional)
        </label>

        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div className="mt-6">
        <label className="block mb-2 font-medium">
          Business Description
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={5}
          className="w-full border rounded-lg p-3"
          required
        />
      </div>

      <div className="mt-8">
        <button
          type="submit"
          className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:opacity-90"
        >
          Register Business
        </button>
      </div>
    </form>
  );
}