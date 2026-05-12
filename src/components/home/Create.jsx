import React, { useState } from "react";

const Create = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    profileImg: null,
  });

  const [errors, setErrors] = useState({});

  // Handle Inputs
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });

    // Remove error while typing
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  // Validation
  const validate = () => {
    let newErrors = {};

    

    // Phone
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Enter valid 10 digit phone number";
    }

    // Email
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      newErrors.email = "Invalid email address";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  console.log('new errors',errors);
  
  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log("Form Submitted", form);

      // API call here
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-2xl font-bold">Create User</h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter full name"
                className={`w-full rounded-2xl border p-3 outline-none ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />

              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Phone Number
              </label>

              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="9876543210"
                className={`w-full rounded-2xl border p-3 outline-none ${
                  errors.phone ? "border-red-500" : "border-gray-300"
                }`}
              />

              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
              )}
            </div>

            {/* Email */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="example@gmail.com"
                className={`w-full rounded-2xl border p-3 outline-none ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />

              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">Address</label>

              <textarea
                rows="5"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                placeholder="Enter address"
                className={`w-full rounded-2xl border p-3 outline-none ${
                  errors.address ? "border-red-500" : "border-gray-300"
                }`}
              />

              {errors.address && (
                <p className="mt-1 text-sm text-red-500">{errors.address}</p>
              )}
            </div>

            {/* Image */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Profile Image
              </label>

              <input
                type="file"
                name="profileImg"
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-gray-300 p-3"
              />

              {errors.profileImg && (
                <p className="mt-1 text-sm text-red-500">{errors.profileImg}</p>
              )}
            </div>

            {/* Buttons */}
            <div className="md:col-span-2 flex justify-end gap-3">
              <button
                type="button"
                className="rounded-2xl border border-gray-300 px-5 py-3"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-2xl bg-black px-5 py-3 text-white"
              >
                Save User
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;
