export default function Products() {
  const products = [
    {
      image: 'https://readdy.ai/api/search-image?query=elegant%20modern%20minimalist%20lounge%20chair%20furniture%20piece%20on%20simple%20clean%20cream%20beige%20background%20professional%20product%20photography%20high%20end%20luxury%20design%20contemporary%20style%20centered%20composition%20soft%20lighting&width=360&height=360&seq=prod-001&orientation=squarish',
      title: 'Modern Lounge Chair',
      subtitle: 'Seating Collection'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=sophisticated%20minimalist%20ceramic%20vase%20decorative%20object%20on%20simple%20clean%20cream%20beige%20background%20professional%20product%20photography%20high%20end%20luxury%20design%20contemporary%20style%20centered%20composition%20soft%20lighting&width=360&height=360&seq=prod-002&orientation=squarish',
      title: 'Artisan Ceramic Vase',
      subtitle: 'Decor Essentials'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=elegant%20modern%20minimalist%20table%20lamp%20lighting%20fixture%20on%20simple%20clean%20cream%20beige%20background%20professional%20product%20photography%20high%20end%20luxury%20design%20contemporary%20style%20centered%20composition%20soft%20lighting&width=360&height=360&seq=prod-003&orientation=squarish',
      title: 'Designer Table Lamp',
      subtitle: 'Lighting Solutions'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=sophisticated%20minimalist%20wooden%20side%20table%20furniture%20piece%20on%20simple%20clean%20cream%20beige%20background%20professional%20product%20photography%20high%20end%20luxury%20design%20contemporary%20style%20centered%20composition%20soft%20lighting&width=360&height=360&seq=prod-004&orientation=squarish',
      title: 'Walnut Side Table',
      subtitle: 'Furniture Classics'
    }
  ];

  return (
    <section id="products" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-20">
        {/* Header */}
        <div className="flex items-start justify-between mb-24">
          <div>
            <span className="inline-block px-6 py-2 border border-white rounded-full text-xs font-medium text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
              FEATURED
            </span>
          </div>
          <div className="flex-1 ml-32">
            <h2 className="text-5xl font-bold text-white leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
              Discover Our Signature<br />Collection Pieces
            </h2>
          </div>
        </div>

        {/* Product Grid */}
        <div className="overflow-x-auto scrollbar-hide -mx-20 px-20">
          <div className="flex gap-8 pb-4" style={{ width: 'max-content' }}>
            {products.map((product, index) => (
              <div key={index} className="flex-shrink-0 cursor-pointer group" style={{ width: '360px' }}>
                <div className="bg-[#F5F3EF] dark:bg-[#1d232d] rounded-2xl overflow-hidden mb-6 transition-transform group-hover:scale-105">
                  <div className="w-full h-full">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                      style={{ width: '360px', height: '360px' }}
                    />
                  </div>
                </div>
                <div className="px-6">
                  <h3 className="text-base font-semibold text-white mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {product.title}
                  </h3>
                  <p className="text-sm" style={{ fontFamily: 'Inter, sans-serif', color: '#999999' }}>
                    {product.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
