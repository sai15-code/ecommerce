import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data';

export function Home() {
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 4);

  return (
    <div className="w-full flex-col flex">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=2500&auto=format&fit=crop" 
            alt="Minimalist person wearing a white t-shirt" 
            className="w-full h-full object-cover object-center object-[50%_40%] scale-105"
          />
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl">
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tighter text-white mb-6 uppercase leading-tight">
              The Perfect<br />Beyonders.
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-md font-light leading-relaxed">
              Obsessively engineered for comfort, structure, and endurance. 
              The last t-shirt you will ever need to search for.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/shop" 
                className="bg-white text-black px-10 py-5 uppercase tracking-widest text-sm font-semibold hover:bg-gray-100 hover:scale-[1.02] transition-all text-center"
              >
                Shop Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy / Features */}
      <section className="py-24 md:py-32 bg-white dark:bg-gray-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 text-center md:text-left">
            <div>
              <h3 className="text-lg font-semibold mb-4 tracking-widest uppercase text-gray-900 dark:text-gray-100">Premium Cotton</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light leading-loose text-sm md:text-base">Sourced organically, heavy-weight yet breathable. Built to drape perfectly and age beautifully through countless washes.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 tracking-widest uppercase text-gray-900 dark:text-gray-100">Minimal Aesthetic</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light leading-loose text-sm md:text-base">No loud branding, no unnecessary details. Pure structural elegance designed to be the foundation of your wardrobe.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 tracking-widest uppercase text-gray-900 dark:text-gray-100">Ethical Craft</h3>
              <p className="text-gray-500 dark:text-gray-400 font-light leading-loose text-sm md:text-base">Produced in small batches by skilled artisans ensuring zero compromises on finish, durability, and fair wages.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <h2 className="text-3xl font-semibold tracking-tighter uppercase text-gray-900 dark:text-gray-100">Essentials</h2>
            <Link to="/shop" className="text-sm font-semibold uppercase tracking-widest underline underline-offset-4 hover:text-gray-500 dark:hover:text-gray-400 transition-colors">View All</Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {featured.map(product => (
              <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col h-full">
                <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-800 mb-4 w-full overflow-hidden relative group-hover:opacity-90 transition-opacity">
                  <img 
                    src={product.images[0]} 
                    alt={product.name} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-sm font-medium tracking-tight group-hover:underline underline-offset-4 text-gray-900 dark:text-gray-100 line-clamp-2">{product.name}</h3>
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100 flex-shrink-0">₹{product.price.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-light">{product.colors.length} Colors</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
