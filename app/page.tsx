'use client';

import { useState, useEffect } from 'react';

type Medicine = {
  id: number;
  name: string;
  category: string;
  description: string;
  pack: string;
};

export default function MedicineManufacturerWebsite() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const medicines: Medicine[] = [
    {
      id: 1,
      name: "Paracure 500",
      category: "Tablet",
      description: "Paracetamol tablets for fever and pain relief.",
      pack: "10x10 Tablets",
    },
    {
      id: 2,
      name: "Ceflox AZ",
      category: "Capsule",
      description: "Broad spectrum antibiotic capsules.",
      pack: "10x6 Capsules",
    },
    {
      id: 3,
      name: "Livofit Syrup",
      category: "Syrup",
      description: "Liver tonic syrup with herbal extracts.",
      pack: "200ml Bottle",
    },
    {
      id: 4,
      name: "Calvit-D3",
      category: "Tablet",
      description: "Calcium and Vitamin D3 supplement tablets.",
      pack: "10x15 Tablets",
    },
    {
      id: 5,
      name: "Gluconex",
      category: "Powder",
      description: "Energy drink powder with electrolytes.",
      pack: "500g Jar",
    },
    {
      id: 6,
      name: "Amoxycare",
      category: "Capsule",
      description: "Amoxicillin capsules for bacterial infections.",
      pack: "10x10 Capsules",
    },
    {
      id: 7,
      name: "Respicure",
      category: "Syrup",
      description: "Cough syrup for dry and wet cough.",
      pack: "100ml Bottle",
    },
    {
      id: 8,
      name: "Vitaboost",
      category: "Tablet",
      description: "Multivitamin and mineral supplement tablets.",
      pack: "10x10 Tablets",
    },
    {
      id: 9,
      name: "Painofast Gel",
      category: "Gel",
      description: "Pain relief gel for muscle and joint pain.",
      pack: "50g Tube",
    },
    {
      id: 10,
      name: "Gastrozen",
      category: "Tablet",
      description: "Antacid tablets for acidity and indigestion.",
      pack: "10x12 Tablets",
    },
    {
      id: 11,
      name: "Dermacure Cream",
      category: "Cream",
      description: "Skin infection treatment cream.",
      pack: "30g Tube",
    },
    {
      id: 12,
      name: "Ironplus",
      category: "Syrup",
      description: "Iron and folic acid syrup for anemia support.",
      pack: "150ml Bottle",
    },
    {
      id: 13,
      name: "Neurofit",
      category: "Capsule",
      description: "Nerve health supplement capsules.",
      pack: "10x10 Capsules",
    },
    {
      id: 14,
      name: "Cardioguard",
      category: "Tablet",
      description: "Cardiac support medicine for blood pressure care.",
      pack: "10x15 Tablets",
    },
    {
      id: 15,
      name: "Zincovit Plus",
      category: "Tablet",
      description: "Zinc and vitamin immunity support tablets.",
      pack: "10x10 Tablets",
    },
    {
      id: 16,
      name: "Oralfresh",
      category: "Mouthwash",
      description: "Antiseptic mouthwash for oral hygiene.",
      pack: "250ml Bottle",
    },
    {
      id: 17,
      name: "Diabecure",
      category: "Tablet",
      description: "Diabetes management tablets.",
      pack: "10x10 Tablets",
    },
    {
      id: 18,
      name: "Femovit",
      category: "Capsule",
      description: "Women wellness and nutrition capsules.",
      pack: "10x10 Capsules",
    },
    {
      id: 19,
      name: "Jointflex",
      category: "Tablet",
      description: "Joint pain and cartilage support tablets.",
      pack: "10x12 Tablets",
    },
    {
      id: 20,
      name: "Coldnil",
      category: "Tablet",
      description: "Cold and flu relief tablets.",
      pack: "10x10 Tablets",
    },
    {
      id: 21,
      name: "Alergo",
      category: "Tablet",
      description: "Anti-allergy medicine tablets.",
      pack: "10x10 Tablets",
    },
    {
      id: 22,
      name: "Kidzyme",
      category: "Syrup",
      description: "Digestive enzyme syrup for children.",
      pack: "100ml Bottle",
    },
    {
      id: 23,
      name: "Renofit",
      category: "Capsule",
      description: "Kidney care support capsules.",
      pack: "10x10 Capsules",
    },
    {
      id: 24,
      name: "Bonecare",
      category: "Tablet",
      description: "Bone strength and calcium support tablets.",
      pack: "10x15 Tablets",
    },
  ];

  useEffect(() => {
    const filtered = medicines.filter((med) =>
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredMedicines(filtered);
  }, [searchQuery]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/919876543210?text=Hello%20XENICHEM%20HEALTH%20CARE',
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50 to-slate-100 text-slate-800">
      {/* Sticky Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-blue-900 shadow-2xl' : 'bg-gradient-to-r from-blue-900 to-blue-800 shadow-lg'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-full flex items-center justify-center text-xl font-bold text-blue-900">
              ⚕️
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">XENICHEM</h1>
              <p className="text-xs text-blue-100">Healthcare Solutions</p>
            </div>
          </div>

          <nav className="flex gap-8 text-sm font-medium">
            <a href="#products" className="text-blue-100 hover:text-yellow-300 transition-colors duration-300">
              Products
            </a>
            <a href="#about" className="text-blue-100 hover:text-yellow-300 transition-colors duration-300">
              About
            </a>
            <a href="#contact" className="text-blue-100 hover:text-yellow-300 transition-colors duration-300">
              Contact
            </a>
          </nav>

          <button
            onClick={handleWhatsApp}
            className="hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          >
            <span>💬</span> WhatsApp
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-700 text-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-yellow-300 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="animate-fade-in-up">
            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Trusted Pharmaceutical Manufacturing from Assam
            </h2>
            <p className="text-lg text-blue-100 leading-relaxed mb-8">
              XENICHEM HEALTH CARE produces reliable medicines for distributors, pharmacies, hospitals, and wellness partners across India.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a href="#products" className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                View Products
              </a>
              <button
                onClick={handleWhatsApp}
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300"
              >
                Quick Enquiry
              </button>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300 hover:bg-white/15">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-300 text-blue-900 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <h3 className="text-5xl font-bold">24+</h3>
                  <p className="mt-2 font-semibold">Products</p>
                </div>

                <div className="bg-gradient-to-br from-green-400 to-green-300 text-blue-900 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <h3 className="text-5xl font-bold">500+</h3>
                  <p className="mt-2 font-semibold">Clients</p>
                </div>

                <div className="bg-gradient-to-br from-blue-400 to-blue-300 text-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <h3 className="text-5xl font-bold">15+</h3>
                  <p className="mt-2 font-semibold">Districts</p>
                </div>

                <div className="bg-gradient-to-br from-purple-400 to-purple-300 text-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <h3 className="text-3xl font-bold">ISO</h3>
                  <p className="mt-2 font-semibold text-sm">Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div>
              <span className="inline-block px-4 py-2 bg-blue-100 text-blue-900 rounded-full text-sm font-semibold mb-4">
                About Us
              </span>
              <h2 className="text-4xl font-bold text-blue-900 mb-4">
                Quality You Can Trust
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-slate-700">
              XENICHEM HEALTH CARE PRIVATE LIMITED is a Barpeta Road, Assam-based
              pharmaceutical manufacturer founded in 2016. We supply distributors,
              medical stores, hospitals, and pharmacies with dependable medicines
              manufactured under strong quality practices.
            </p>

            <p className="text-lg leading-relaxed text-slate-700">
              Registered with ROC Shillong, CIN: U85320AS2016PTC017640, our team
              focuses on compliance, ethical manufacturing, and timely product
              supply.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-900">2016</div>
                <div className="text-sm text-slate-600">Founded</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">100%</div>
                <div className="text-sm text-slate-600">Quality</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-slate-600">Support</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 rounded-3xl p-8 text-white shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">ISO Certified</h3>
                    <p className="text-blue-100">Manufacturing standards</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Pan-Assam Reach</h3>
                    <p className="text-blue-100">Across 15+ districts</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-400 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Trusted Partner</h3>
                    <p className="text-blue-100">500+ pharmacy clients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-900 rounded-full text-sm font-semibold mb-4">
            Our Products
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Comprehensive Medicine Portfolio
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover our range of trusted pharmaceutical products for your healthcare needs
          </p>
        </div>

        <div className="mb-10">
          <div className="relative">
            <input
              type="text"
              placeholder="🔍 Search medicines by name or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-full border-2 border-slate-300 shadow-lg focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all duration-300 text-lg"
            />
          </div>
          {searchQuery && (
            <p className="mt-3 text-sm text-slate-600">
              Found <span className="font-semibold text-blue-900">{filteredMedicines.length}</span> product{filteredMedicines.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(filteredMedicines.length > 0 ? filteredMedicines : medicines).map((medicine, index) => (
            <div
              key={medicine.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-100 hover:border-blue-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 h-24 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors"></div>
                <div className="text-4xl group-hover:scale-125 transition-transform duration-300 z-10">
                  💊
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-block bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-900 text-xs px-3 py-1 rounded-full font-semibold">
                    {medicine.category}
                  </span>
                  <span className="text-xs text-slate-400">#{medicine.id}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2">
                  {medicine.name}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                  {medicine.description}
                </p>

                <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-3 text-sm text-slate-700 mb-4 border border-slate-200">
                  <strong className="block text-slate-800">Pack:</strong>
                  <span>{medicine.pack}</span>
                </div>

                <button
                  onClick={handleWhatsApp}
                  className="w-full bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg transform group-hover:scale-105"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {searchQuery && filteredMedicines.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-lg text-slate-600">
              No medicines found matching "<span className="font-semibold">{searchQuery}</span>"
            </p>
          </div>
        )}
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-900 rounded-full text-sm font-semibold mb-4">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-slate-600">
              Leading pharmaceutical excellence across Assam and beyond
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-blue-300 hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50">
              <div className="text-6xl mb-5 group-hover:scale-110 transition-transform duration-300">
                🏭
              </div>
              <h3 className="text-2xl font-bold mb-3 text-blue-900">Modern Manufacturing</h3>
              <p className="text-slate-600 leading-relaxed">
                State-of-the-art pharmaceutical manufacturing units equipped with advanced technology and strict quality control systems to ensure product excellence.
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-green-300 hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50">
              <div className="text-6xl mb-5 group-hover:scale-110 transition-transform duration-300">
                🚚
              </div>
              <h3 className="text-2xl font-bold mb-3 text-blue-900">Swift Distribution</h3>
              <p className="text-slate-600 leading-relaxed">
                Reliable and timely delivery network supporting distributors, wholesalers, and retail pharmacies with efficient logistics across regions.
              </p>
            </div>

            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-purple-300 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50">
              <div className="text-6xl mb-5 group-hover:scale-110 transition-transform duration-300">
                ✅
              </div>
              <h3 className="text-2xl font-bold mb-3 text-blue-900">Quality Assured</h3>
              <p className="text-slate-600 leading-relaxed">
                Every medicine is manufactured under ISO-certified standards and rigorous safety protocols to guarantee maximum efficacy and purity.
              </p>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
              <div className="text-4xl font-bold text-blue-900 mb-2">50+</div>
              <div className="text-slate-700 font-semibold">Medicine SKUs</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border border-green-200">
              <div className="text-4xl font-bold text-green-700 mb-2">8+</div>
              <div className="text-slate-700 font-semibold">Years Experience</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl border border-purple-200">
              <div className="text-4xl font-bold text-purple-700 mb-2">500+</div>
              <div className="text-slate-700 font-semibold">Active Partners</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl border border-yellow-200">
              <div className="text-4xl font-bold text-yellow-700 mb-2">100%</div>
              <div className="text-slate-700 font-semibold">Customer Trust</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gradient-to-r from-blue-900 via-blue-800 to-cyan-700 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Partner With Us?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Connect with our sales team for bulk orders, distributorship opportunities, and pharmacy supply solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-2xl">
                  📞
                </div>
                <h3 className="font-bold text-xl">Phone</h3>
              </div>
              <p className="text-blue-100 text-lg font-semibold">+91 98765 43210</p>
              <p className="text-blue-100 text-sm mt-2">Available 9 AM - 6 PM IST</p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-2xl">
                  ✉️
                </div>
                <h3 className="font-bold text-xl">Email</h3>
              </div>
              <p className="text-blue-100 text-lg font-semibold break-all">dipbprd@gmail.com</p>
              <p className="text-blue-100 text-sm mt-2">Response within 24 hours</p>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center text-2xl">
                  📍
                </div>
                <h3 className="font-bold text-xl">Address</h3>
              </div>
              <p className="text-blue-100 text-lg font-semibold">VILL- CHANDANPUR</p>
              <p className="text-blue-100 text-sm mt-2">BARPETA ROAD, ASSAM - 781315</p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
            >
              <span>💬</span> Start WhatsApp Conversation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-slate-300 py-12 border-t-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-blue-900">
                  ⚕️
                </div>
                <span className="font-bold text-white text-lg">XENICHEM</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Trusted pharmaceutical manufacturer serving healthcare partners across India.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#products" className="text-slate-400 hover:text-yellow-300 transition">Products</a></li>
                <li><a href="#about" className="text-slate-400 hover:text-yellow-300 transition">About Us</a></li>
                <li><a href="#contact" className="text-slate-400 hover:text-yellow-300 transition">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>📞 +91 98765 43210</li>
                <li>✉️ dipbprd@gmail.com</li>
                <li>📍 Barpeta Road, Assam</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-yellow-400 rounded-full flex items-center justify-center transition duration-300 text-white hover:text-blue-900">
                  f
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-yellow-400 rounded-full flex items-center justify-center transition duration-300 text-white hover:text-blue-900">
                  𝕏
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-center">
            <p className="text-sm text-slate-400 mb-2">
              © 2026 XENICHEM HEALTH CARE PRIVATE LIMITED. All rights reserved.
            </p>
            <p className="text-xs text-slate-500">
              CIN: U85320AS2016PTC017640 | ROC Shillong
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-8 right-8 md:hidden w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-full shadow-2xl flex items-center justify-center text-3xl hover:scale-110 transition-transform duration-300 hover:shadow-3xl z-40"
        title="WhatsApp"
      >
        💬
      </button>
    </div>
  );
}
