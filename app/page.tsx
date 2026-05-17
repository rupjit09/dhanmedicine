// DEPLOYMENT GUIDE
// 1. Create a free account on Vercel: https://vercel.com
// 2. Upload this React project to GitHub.
// 3. Import the GitHub repository into Vercel.
// 4. Click Deploy.
// 5. Your medicine business website will go live instantly.
//
// Recommended Features To Add:
// - WhatsApp enquiry integration
// - Real medicine images
// - Distributor login panel
// - Product PDF catalogue
// - GST & company registration details
// - SEO optimization
// - Admin dashboard
//
// Suggested Domain Names:
// - healthcarepharma.in
// - yourcompanypharma.com
// - yourbrandmedicines.in
//
// Technologies Used:
// - React
// - Tailwind CSS
// - Responsive Design
//
export default function MedicineManufacturerWebsite(): JSX.Element {
  const medicines = [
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

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      {/* Header */}
      <header className="bg-blue-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">HealthCare Pharma Pvt. Ltd.</h1>
            <p className="text-sm text-blue-100 mt-1">
              Trusted Medicine Manufacturer for Distributors & Pharmacies
            </p>
          </div>

          <nav className="flex gap-6 text-sm font-medium">
            <a href="#products" className="hover:text-yellow-300 transition">
              Products
            </a>
            <a href="#about" className="hover:text-yellow-300 transition">
              About
            </a>
            <a href="#contact" className="hover:text-yellow-300 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-cyan-700 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-bold leading-tight">
              Quality Medicines for Wholesale Distribution
            </h2>
            <p className="mt-6 text-lg text-blue-100 leading-relaxed">
              We manufacture high-quality pharmaceutical products for distributors,
              medical stores, hospitals, and pharmacies across India.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <button className="bg-yellow-400 text-black px-6 py-3 rounded-2xl font-semibold shadow hover:scale-105 transition">
                View Products
              </button>
              <button className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-blue-900 transition">
                Contact Sales Team
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white text-blue-900 rounded-2xl p-5 text-center shadow-lg">
                <h3 className="text-4xl font-bold">24+</h3>
                <p className="mt-2 font-medium">Medicine Products</p>
              </div>

              <div className="bg-white text-blue-900 rounded-2xl p-5 text-center shadow-lg">
                <h3 className="text-4xl font-bold">500+</h3>
                <p className="mt-2 font-medium">Pharmacy Clients</p>
              </div>

              <div className="bg-white text-blue-900 rounded-2xl p-5 text-center shadow-lg">
                <h3 className="text-4xl font-bold">15+</h3>
                <p className="mt-2 font-medium">States Covered</p>
              </div>

              <div className="bg-white text-blue-900 rounded-2xl p-5 text-center shadow-lg">
                <h3 className="text-4xl font-bold">ISO</h3>
                <p className="mt-2 font-medium">Certified Manufacturing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl shadow-xl p-10">
          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            About Our Company
          </h2>

          <p className="text-lg leading-relaxed text-slate-700">
            HealthCare Pharma Pvt. Ltd. is a pharmaceutical manufacturing company
            supplying reliable and affordable medicines to distributors and
            pharmacies. Our product portfolio includes tablets, capsules,
            syrups, creams, powders, and wellness products manufactured under
            strict quality standards.
          </p>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="text-4xl font-bold text-blue-900">
              Our Medicine Products
            </h2>
            <p className="text-slate-600 mt-2">
              Explore our pharmaceutical product portfolio.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search medicines..."
            className="px-5 py-3 rounded-2xl border border-slate-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {medicines.map((medicine) => (
            <div
              key={medicine.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden border border-slate-100"
            >
              <div className="bg-gradient-to-r from-blue-700 to-cyan-600 h-32 flex items-center justify-center">
                <div className="bg-white text-blue-900 rounded-full w-20 h-20 flex items-center justify-center text-3xl font-bold shadow-lg">
                  💊
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-blue-100 text-blue-900 text-xs px-3 py-1 rounded-full font-semibold">
                    {medicine.category}
                  </span>
                  <span className="text-xs text-slate-500">ID #{medicine.id}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  {medicine.name}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {medicine.description}
                </p>

                <div className="bg-slate-100 rounded-2xl p-3 text-sm text-slate-700 mb-4">
                  <strong>Packaging:</strong> {medicine.pack}
                </div>

                <button className="w-full bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-2xl font-semibold transition">
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-14">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-100 rounded-3xl p-8 shadow-md hover:shadow-xl transition">
              <div className="text-5xl mb-5">🏭</div>
              <h3 className="text-2xl font-bold mb-3">Modern Manufacturing</h3>
              <p className="text-slate-600 leading-relaxed">
                Advanced pharmaceutical manufacturing units with strict quality
                control systems.
              </p>
            </div>

            <div className="bg-slate-100 rounded-3xl p-8 shadow-md hover:shadow-xl transition">
              <div className="text-5xl mb-5">🚚</div>
              <h3 className="text-2xl font-bold mb-3">Fast Distribution</h3>
              <p className="text-slate-600 leading-relaxed">
                Timely delivery support for distributors, wholesalers, and retail
                pharmacies.
              </p>
            </div>

            <div className="bg-slate-100 rounded-3xl p-8 shadow-md hover:shadow-xl transition">
              <div className="text-5xl mb-5">✅</div>
              <h3 className="text-2xl font-bold mb-3">Quality Assurance</h3>
              <p className="text-slate-600 leading-relaxed">
                All medicines are manufactured under certified quality standards
                and safety protocols.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-gradient-to-r from-blue-900 to-cyan-700 text-white py-20"
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-5">
            Connect With Our Sales Team
          </h2>

          <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Interested in bulk orders, distributorship, or pharmacy supply?
            Contact us today for pricing and business partnerships.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6">
              <h3 className="font-bold text-xl mb-2">📞 Phone</h3>
              <p>+91 98765 43210</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6">
              <h3 className="font-bold text-xl mb-2">✉️ Email</h3>
              <p>sales@healthcarepharma.com</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6">
              <h3 className="font-bold text-xl mb-2">📍 Address</h3>
              <p>Hyderabad, Telangana, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 py-6 text-center">
        <p>
          © 2026 HealthCare Pharma Pvt. Ltd. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
