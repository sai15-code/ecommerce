import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { useCart } from '../context/CartContext';
import { ChevronRight, Minus, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-32">
        <h2 className="text-2xl font-bold mb-4 uppercase tracking-wider">Product Not Found</h2>
        <Link to="/shop" className="text-sm uppercase tracking-widest underline underline-offset-4 hover:text-gray-500 transition-colors">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      setError('Please select a size and color.');
      return;
    }
    setError('');
    addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity
    });
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <button 
        onClick={() => navigate(-1)} 
        className="text-sm font-medium uppercase tracking-wider text-gray-500 hover:text-black dark:hover:text-white transition-colors mb-6 flex items-center gap-2"
      >
        &larr; Back
      </button>

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-400 mb-12">
        <Link to="/" className="hover:text-black dark:hover:text-white transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-black dark:hover:text-white transition-colors">Shop</Link>
        <ChevronRight size={12} />
        <span className="text-black dark:text-white font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Images */}
        <div className="space-y-6">
          <div className="aspect-[4/5] bg-gray-50 dark:bg-gray-900 w-full overflow-hidden transition-colors">
            <img 
              key={selectedColor} 
              src={product.images[Math.max(0, product.colors.indexOf(selectedColor || product.colors[0]))] || product.images[0]} 
              alt={product.name} 
              className="w-full h-full object-cover object-center animate-in fade-in duration-500" 
            />
          </div>
        </div>

        {/* Details (Sticky) */}
        <div className="lg:sticky lg:top-32 self-start space-y-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 dark:text-gray-100 uppercase mb-4 transition-colors">{product.name}</h1>
            <p className="text-xl font-medium text-gray-900 dark:text-gray-100 transition-colors">₹{product.price.toLocaleString('en-IN')}</p>
          </div>

          <div className="prose prose-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed transition-colors">
            <p>{product.description}</p>
          </div>

          {/* Color Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-gray-100 transition-colors">Color: <span className="font-light text-gray-500 dark:text-gray-400">{selectedColor || 'Select'}</span></h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "px-6 py-3 text-sm font-medium border transition-colors uppercase tracking-wide",
                    selectedColor === color 
                      ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black" 
                      : "border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400 hover:border-black hover:text-black dark:hover:border-white dark:hover:text-white"
                  )}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-gray-100 transition-colors">Size: <span className="font-light text-gray-500 dark:text-gray-400">{selectedSize || 'Select'}</span></h3>
              <button className="text-xs font-medium uppercase underline underline-offset-4 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "py-3 text-sm font-medium border transition-colors uppercase tracking-wide",
                    selectedSize === size 
                      ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black" 
                      : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-900 dark:text-gray-100 transition-colors">Quantity</h3>
            <div className="inline-flex items-center border border-gray-200 dark:border-gray-800 transition-colors">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-14 h-12 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-black dark:hover:text-white transition-colors"
              >
                <Minus size={16} className="stroke-[1.5]" />
              </button>
              <span className="w-12 text-center text-sm font-medium text-black dark:text-white transition-colors">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-14 h-12 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-black dark:hover:text-white transition-colors"
              >
                <Plus size={16} className="stroke-[1.5]" />
              </button>
            </div>
          </div>

          {error && <p className="text-red-500 dark:text-red-400 text-sm font-medium tracking-wide transition-colors">{error}</p>}

          {/* Add to Cart & Buy Now */}
          <div className="space-y-4">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-transparent text-black dark:text-white border border-black dark:border-white py-5 text-sm font-semibold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              Add To Cart
            </button>
            <button 
              onClick={() => {
                if (!selectedSize || !selectedColor) {
                  setError('Please select a size and color.');
                  return;
                }
                const item = { product, size: selectedSize, color: selectedColor, quantity };
                navigate('/checkout', { state: { singleItem: item } });
              }}
              className="w-full bg-black text-white dark:bg-white dark:text-black py-5 text-sm font-semibold uppercase tracking-widest hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
            >
              Buy It Now
            </button>
          </div>
          
          {/* Details Accordions (Mocked visually) */}
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8 space-y-6 transition-colors">
            {['Details & Fit', 'Shipping & Returns', 'Care Instructions'].map((tab) => (
              <div key={tab} className="flex items-center justify-between cursor-pointer group pb-4 border-b border-transparent hover:border-gray-100 dark:hover:border-gray-800 transition-colors">
                <span className="text-sm font-medium uppercase tracking-wider text-gray-800 dark:text-gray-200 group-hover:text-black dark:group-hover:text-white transition-colors">{tab}</span>
                <Plus size={18} className="text-gray-400 dark:text-gray-500 group-hover:text-black dark:group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
