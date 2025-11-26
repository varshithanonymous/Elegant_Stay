"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    "check_in_date": "",
    "check_out_date": "",
    "room_type": "",
    "guests": "",
    "special_requests": "",
    "rate_code": ""
});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({
    "check_in_date": "",
    "check_out_date": "",
    "room_type": "",
    "guests": "",
    "special_requests": "",
    "rate_code": ""
});
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">

      <nav className="fixed top-0 w-full backdrop-blur-xl z-50 border-b py-4" style={{ borderColor: "#334155", background: "#0f172add" }}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">Elegant Stay</h1>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features">Features</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
            <button className="rounded-xl px-6 py-2 font-semibold" style={{ background: "#6366f1" }}>Get Started</button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Welcome to Elegant Stay Boutique Hotel</h1>
            <p className="text-xl md:text-3xl opacity-90 mb-10">Experience timeless elegance, luxurious comfort, and personalized service in the heart of the city.</p>
            <div className="flex gap-4 justify-center">
              <button className="rounded-xl px-12 py-6 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>Book Your Stay</button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold glass-effect" style={{ borderColor: "#334155" }}>Explore Our Rooms</button>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">room_icon.png</div><h3 className="text-2xl font-bold mb-3">Luxurious Room Options</h3><p className="opacity-80">Choose from elegantly designed rooms and suites featuring premium bedding, curated décor, and stunning city views.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">dining_icon.png</div><h3 className="text-2xl font-bold mb-3">Exceptional Dining</h3><p className="opacity-80">Indulge in a culinary experience at our in-house restaurant, offering gourmet dishes crafted from the finest ingredients.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">location_icon.png</div><h3 className="text-2xl font-bold mb-3">Prime Location</h3><p className="opacity-80">Situated in the heart of the city, we’re just minutes away from iconic landmarks, shopping districts, and cultural attractions.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">amenities_icon.png</div><h3 className="text-2xl font-bold mb-3">State-of-the-Art Amenities</h3><p className="opacity-80">Enjoy complimentary Wi-Fi, a fitness center, spa services, and a rooftop lounge with breathtaking views.</p></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-5xl mb-4">safety_icon.png</div><h3 className="text-2xl font-bold mb-3">Commitment to Safety</h3><p className="opacity-80">Our hotel upholds the highest standards of cleanliness and safety, including enhanced COVID-19 protocols.</p></div>
          </div>
        </section>

        <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Reviews</h2>
          <p className="text-xl text-center opacity-80 mb-12">What people say</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"Elegant Stay exceeded my expectations with its impeccable service and stunning decor. The rooms were luxurious, and the rooftop views were mesmerizing!"</p><div><div className="font-bold">Emma Johnson</div><div className="opacity-70">Travel Blogger</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐</div><p className="mb-6 italic">"As a frequent business traveler, I appreciate the thoughtful amenities and professional service. Elegant Stay made my trip stress-free and enjoyable."</p><div><div className="font-bold">Michael Davis</div><div className="opacity-70">Corporate Executive</div></div></div><div className="glass-effect rounded-xl p-8 shadow-lg"><div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div><p className="mb-6 italic">"I hosted a small event here, and the staff ensured everything was flawless. Guests loved the ambiance and food!"</p><div><div className="font-bold">Sophia Martinez</div><div className="opacity-70">Event Organizer</div></div></div>
          </div>
        </section>

        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Get In Touch</h2>
          <div className="glass-effect rounded-2xl p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div><label className="block mb-2 font-semibold">Check-in Date</label><input type="text" name="check_in_date" required value={formData.check_in_date} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Check-out Date</label><input type="text" name="check_out_date" required value={formData.check_out_date} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Room Type</label><input type="text" name="room_type" required value={formData.room_type} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Number of Guests</label><input type="number" name="guests" required value={formData.guests} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="" /></div>
<div><label className="block mb-2 font-semibold">Special Requests</label><textarea name="special_requests"  value={formData.special_requests} onChange={handleFormChange} rows="5" className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Any specific requirements..."></textarea></div>
<div><label className="block mb-2 font-semibold">Rate Code</label><input type="text" name="rate_code"  value={formData.rate_code} onChange={handleFormChange} className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none" placeholder="Enter rate code if applicable" /></div>
              {submitStatus === "success" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#10b981", color: "white" }}>✓ Submitted!</div>}
              {submitStatus === "error" && <div className="rounded-xl p-5 text-center font-semibold" style={{ background: "#ef4444", color: "white" }}>✗ Error!</div>}
              <button type="submit" disabled={isSubmitting} className="w-full rounded-xl px-8 py-5 text-xl font-bold" style={{ background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)" }}>
                {isSubmitting ? "⏳ Submitting..." : "🚀 Submit"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{ borderColor: "#334155" }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="opacity-60">© 2024 Elegant Stay • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}
