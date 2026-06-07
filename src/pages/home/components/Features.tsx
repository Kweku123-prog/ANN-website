export default function Features() {
  const features = [
    {
      icon: 'ri-palette-line',
      title: 'Curated Collections',
      description: 'Handpicked designs from renowned creators worldwide, ensuring each piece meets our exacting standards for quality and aesthetic excellence.'
    },
    {
      icon: 'ri-leaf-line',
      title: 'Sustainable Materials',
      description: 'Committed to environmental responsibility, we source eco-friendly materials and partner with manufacturers who prioritize sustainable practices.'
    },
    {
      icon: 'ri-customer-service-2-line',
      title: 'Expert Consultation',
      description: 'Our design specialists provide personalized guidance to help you create cohesive spaces that reflect your unique style and functional needs.'
    }
  ];

  return (
    <section id="features" className="py-28 bg-[#F8F6F3]">
      <div className="max-w-7xl mx-auto px-20">
        {/* Header */}
        <div className="mb-20">
          <p className="text-xs uppercase tracking-wider mb-4" style={{ fontFamily: 'Inter, sans-serif', color: '#999999' }}>
            WHY CHOOSE US
          </p>
          <h2 className="text-6xl font-extrabold leading-tight" style={{ fontFamily: 'Inter, sans-serif', color: '#000000' }}>
            Excellence in Every<br />Detail We Deliver
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-[#EEEBE8] dark:bg-[#1d232d] rounded-2xl p-10">
              <div className="w-12 h-12 flex items-center justify-center mb-6">
                <i className={`${feature.icon} text-5xl`} style={{ color: '#000000', lineHeight: 1 }}></i>
              </div>
              <h3 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Inter, sans-serif', color: '#000000' }}>
                {feature.title}
              </h3>
              <p className="text-[15px] leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', color: '#666666', lineHeight: '1.6' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
