import { BiCheckCircle, BiMapPin, BiPhone } from "react-icons/bi";

// About Us Page Component
function AboutUs() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&h=400&fit=crop"
          alt="Team collaboration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex justify-center items-center bg-black/10 backdrop-blur-md">
          <div className="px-4 text-white text-center">
            <h1 className="mb-4 font-bold text-5xl">About Zero4</h1>
            <p className="mx-auto max-w-2xl text-xl">
              Your trusted partner in quality construction supplies and hardware
              solutions
            </p>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="mx-auto px-4 py-16 max-w-7xl">
        <div className="items-center gap-12 grid md:grid-cols-2 mb-20">
          <div>
            <h2 className="mb-6 font-bold text-gray-900 text-3xl">Our Story</h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Founded in 2010, Zero4 has grown from a small local hardware store
              to a leading supplier of construction materials and tools across
              the region. Our journey began with a simple mission: to provide
              contractors, builders, and DIY enthusiasts with top-quality
              products at competitive prices.
            </p>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Over the years, we've built strong relationships with
              manufacturers and suppliers worldwide, allowing us to offer an
              extensive range of screws, fasteners, fixings, nails, building
              products, tools, safety equipment, and metalwork supplies.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, we serve thousands of customers, from professional
              contractors to home improvement enthusiasts, all benefiting from
              our expertise, reliable service, and commitment to quality.
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop"
              alt="Hardware store"
              className="shadow-xl rounded-lg"
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="mb-12 font-bold text-gray-900 text-3xl text-center">
            Our Values
          </h2>
          <div className="gap-8 grid md:grid-cols-3">
            <div className="bg-white shadow-md p-8 rounded-lg">
              <div className="flex justify-center items-center bg-orange-500 mb-6 rounded-full w-16 h-16">
                <BiCheckCircle className="text-white" size={32} />
              </div>
              <h3 className="mb-4 font-bold text-gray-900 text-xl">
                Quality First
              </h3>
              <p className="text-gray-700">
                We source only the highest quality products from trusted
                manufacturers, ensuring every item meets rigorous standards.
              </p>
            </div>
            <div className="bg-white shadow-md p-8 rounded-lg">
              <div className="flex justify-center items-center bg-orange-500 mb-6 rounded-full w-16 h-16">
                <BiPhone className="text-white" size={32} />
              </div>
              <h3 className="mb-4 font-bold text-gray-900 text-xl">
                Customer Service
              </h3>
              <p className="text-gray-700">
                Our knowledgeable team is always ready to help you find the
                right products and provide expert advice for your projects.
              </p>
            </div>
            <div className="bg-white shadow-md p-8 rounded-lg">
              <div className="flex justify-center items-center bg-orange-500 mb-6 rounded-full w-16 h-16">
                <BiMapPin className="text-white" size={32} />
              </div>
              <h3 className="mb-4 font-bold text-gray-900 text-xl">
                Reliability
              </h3>
              <p className="text-gray-700">
                Fast delivery, consistent stock availability, and dependable
                service you can count on for every project.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="mb-12 font-bold text-gray-900 text-3xl text-center">
            Meet Our Team
          </h2>
          <div className="gap-8 grid md:grid-cols-4">
            {[
              {
                name: "John Mitchell",
                role: "Founder & CEO",
                img: "photo-1560250097-0b93528c311a",
              },
              {
                name: "Sarah Chen",
                role: "Operations Manager",
                img: "photo-1573496359142-b8d87734a5a2",
              },
              {
                name: "Michael Torres",
                role: "Sales Director",
                img: "photo-1472099645785-5658abf4ff4e",
              },
              {
                name: "Emily Roberts",
                role: "Customer Service Lead",
                img: "photo-1580489944761-15a19d654956",
              },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={`https://images.unsplash.com/${member.img}?w=300&h=300&fit=crop`}
                  alt={member.name}
                  className="mb-4 rounded-lg w-full h-64 object-cover"
                />
                <h3 className="font-bold text-gray-900 text-lg">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
