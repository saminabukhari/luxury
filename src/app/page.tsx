"use client";

import React, { useState } from "react";

export default function Page() {
  const [appointments, setAppointments] = useState<string[]>([]);

  return (
    <main className="bg-[#f8f6f3] text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-[#7a6f66]">
            Shahenshah Hospital
          </h1>
          <ul className="hidden md:flex space-x-6 text-sm font-medium">
            {[
              "Home",
              "Departments",
              "Doctors",
              "Appointments",
              "Facilities",
              "About",
              "Reviews",
              "Contact",
            ].map((item) => (
              <li key={item} className="hover:text-[#c4a484] cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative">
        <img
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118"
          alt="Luxury Hospital"
          className="w-full h-[90vh] object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center">
          <div className="max-w-4xl px-6 text-white">
            <h2 className="text-4xl md:text-5xl font-light leading-tight">
              Shahenshah Hospital <br /> Excellence in Healthcare
            </h2>
            <p className="mt-4 max-w-xl text-gray-200">
              Advanced medical care with compassion, comfort, and trust.
            </p>
            <button className="mt-6 bg-[#c4a484] text-white px-6 py-3 rounded-md hover:bg-[#b49678] transition">
              Book Appointment
            </button>
          </div>
        </div>
      </section>

      {/* ================= DEPARTMENTS ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-light text-center mb-12">
          Our Medical Departments
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Cardiology",
            "Orthopedics",
            "Pediatrics",
            "Gynecology",
            "Neurology",
            "Dermatology",
            "Dental Care",
            "Emergency",
          ].map((dept) => (
            <div
              key={dept}
              className="bg-white rounded-xl p-6 text-center shadow hover:shadow-lg transition"
            >
              <img
                src="https://images.unsplash.com/photo-1580281657521-4a9c1f6a5c63"
                alt={dept}
                className="w-full h-32 object-cover rounded mb-4"
              />
              <p className="text-lg font-medium text-[#7a6f66]">{dept}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= DOCTORS ================= */}
      <section className="bg-[#f1eee9] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-light text-center mb-12">
            Meet Our Specialists
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((doc) => (
              <div key={doc} className="bg-white rounded-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d"
                  alt="Doctor"
                  className="w-full h-56 object-cover"
                />
                <div className="p-4 text-center">
                  <p className="font-medium">Dr. Specialist {doc}</p>
                  <p className="text-sm text-gray-500">
                    Senior Medical Consultant
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= APPOINTMENT FORM ================= */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-light text-center mb-10">
          Book an Appointment
        </h3>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setAppointments([...appointments, "New Appointment"]);
          }}
          className="bg-white rounded-xl shadow p-8 grid md:grid-cols-2 gap-6"
        >
          <input className="border p-3 rounded" placeholder="Full Name" />
          <input className="border p-3 rounded" placeholder="Phone Number" />
          <input className="border p-3 rounded" placeholder="Department" />
          <input className="border p-3 rounded" placeholder="Preferred Date" />
          <textarea
            className="border p-3 rounded md:col-span-2"
            placeholder="Health Concern"
          />
          <button className="md:col-span-2 bg-[#c4a484] text-white py-3 rounded hover:bg-[#b49678]">
            Confirm Appointment
          </button>
        </form>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="bg-[#f1eee9] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-light text-center mb-12">
            Hospital Gallery
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
              "https://images.unsplash.com/photo-1586773860418-d37222d8fce3",
              "https://images.unsplash.com/photo-1576765607924-3f7b41c8a9c5",
            ].map((img, i) => (
              <img
                key={i}
                src={img}
                className="rounded-xl object-cover h-64 w-full"
                alt="Hospital"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#7a6f66] text-white py-8 text-center">
        <p>© 2026 Shahenshah Hospital. All rights reserved.</p>
      </footer>

    </main>
  );
}
