import { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { SlidersHorizontal, ChevronDown, ChevronRight, X } from 'lucide-react';

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLORS = ["White", "Black", "Grey", "Navy", "Olive", "Charcoal", "Faded Black", "Sand"];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const categoryQuery = searchParams.get('category') || '';

  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setMinPrice('');
    setMaxPrice('');
    setSearchParams(new URLSearchParams());
  };

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter(p => {
      const sizeMatch = selectedSizes.length === 0 || p.sizes.some(s => selectedSizes.includes(s));
      const colorMatch = selectedColors.length === 0 || p.colors.some(c => selectedColors.includes(c));
      const searchMatch = !searchQuery || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.colors.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
      const categoryMatch = !categoryQuery || p.category === categoryQuery;
      
      let priceMatch = true;
      if (minPrice && !isNaN(Number(minPrice))) {
        priceMatch = priceMatch && p.price >= Number(minPrice);
      }
      if (maxPrice && !isNaN(Number(maxPrice))) {
        priceMatch = priceMatch && p.price <= Number(maxPrice);
      }

      return sizeMatch && colorMatch && searchMatch && categoryMatch && priceMatch;
    });

    switch (sortBy) {
      case 'price-asc':
        return result.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return result.sort((a, b) => b.price - a.price);
      case 'featured':
      default:
        // Use ID sorting as fallback so featured looks natural
        return result.sort((a, b) => a.id.localeCompare(b.id));
    }
  }, [selectedSizes, selectedColors, searchQuery, categoryQuery, minPrice, maxPrice, sortBy]);

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-semibold tracking-tighter uppercase mb-2">
            {searchQuery ? `Search: "${searchQuery}"` : categoryQuery ? categoryQuery : 'Shop All'}
          </h1>
          <p className="text-gray-500 font-light">Explore our collection of meticulously crafted basics.</p>
        </div>
        
        <div className="flex items-center gap-4 self-start md:self-auto relative" ref={sortRef}>
           {/* Mobile Filter Toggle */}
          <button 
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-gray-500 transition-colors md:hidden"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
          
          <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Sort by: 
            <button 
              onClick={() => setIsSortOpen(!isSortOpen)} 
              className="text-black dark:text-white flex items-center hover:opacity-70 transition-opacity"
            >
              {sortOptions.find(o => o.value === sortBy)?.label} <ChevronDown size={14} className="ml-1"/>
            </button>
            
            {isSortOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 shadow-lg z-20 py-2">
                {sortOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortBy(option.value as SortOption);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors ${sortBy === option.value ? 'text-black dark:text-white font-semibold' : 'text-gray-500 dark:text-gray-400'}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12 relative md:items-start">
        {/* Mobile Filter Overlay */}
        {showFilters && (
          <div className="fixed inset-0 z-[100] md:hidden bg-black/50" onClick={() => setShowFilters(false)} />
        )}
        
        {/* Sidebar Filters */}
        <aside className={`fixed md:sticky md:top-32 md:h-[calc(100vh-8rem)] inset-y-0 right-0 z-[101] w-[80vw] max-w-sm md:w-64 bg-white dark:bg-gray-950 md:bg-transparent p-6 md:p-0 flex-shrink-0 space-y-10 overflow-y-auto transform transition-transform duration-300 md:transform-none ${showFilters ? 'translate-x-0 border-l border-gray-100 dark:border-gray-800 shadow-2xl md:shadow-none' : 'translate-x-full md:block md:translate-x-0'}`}>
          <div className="flex items-center justify-between md:hidden mb-6">
            <h2 className="text-xl font-bold uppercase">Filters</h2>
            <button onClick={() => setShowFilters(false)} className="p-2"><X size={24} /></button>
          </div>
          {/* Sizes */}
          <div>
            <h3 className="font-semibold uppercase tracking-wider text-sm mb-4">Size</h3>
            <div className="grid grid-cols-3 gap-2">
              {SIZES.map(size => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`py-2 px-3 text-xs font-medium border ${
                    selectedSizes.includes(size) 
                      ? 'border-black bg-black text-white dark:bg-white dark:text-black dark:border-white' 
                      : 'border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white'
                  } transition-colors uppercase`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div>
            <h3 className="font-semibold uppercase tracking-wider text-sm mb-4">Color</h3>
            <div className="flex flex-col gap-3">
              {COLORS.map(color => (
                <button 
                  key={color} 
                  onClick={() => toggleColor(color)}
                  className="flex items-center gap-3 cursor-pointer group text-left w-full focus:outline-none"
                >
                  <div className={`w-4 h-4 border flex items-center justify-center transition-colors flex-shrink-0 ${
                    selectedColors.includes(color) ? 'bg-black border-black dark:bg-white dark:border-white' : 'border-gray-300 dark:border-gray-600 group-hover:border-black dark:group-hover:border-white'
                  }`}>
                    {selectedColors.includes(color) && <div className="w-2 h-2 bg-white dark:bg-black" />}
                  </div>
                  <span className={`text-sm transition-colors ${selectedColors.includes(color) ? 'font-medium text-black dark:text-white' : 'text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'}`}>
                    {color}
                  </span>
                </button>
              ))}
            </div>
          </div>
          {/* Price Range */}
          <div>
            <h3 className="font-semibold uppercase tracking-wider text-sm mb-4">Price Selection (₹)</h3>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                placeholder="Min" 
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full bg-transparent border border-gray-200 dark:border-gray-800 p-2 text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
              <span className="text-gray-400">-</span>
              <input 
                type="number" 
                placeholder="Max" 
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-transparent border border-gray-200 dark:border-gray-800 p-2 text-sm text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors"
              />
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="w-full py-24 text-center">
              <p className="text-gray-500">No products found matching your criteria.</p>
              <button 
                onClick={clearFilters}
                className="mt-6 text-sm font-medium uppercase underline underline-offset-4 hover:text-gray-500 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {filteredProducts.map(product => (
                <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col h-full">
                  <div className="aspect-[3/4] bg-gray-100 dark:bg-gray-900 mb-4 w-full overflow-hidden relative group-hover:opacity-90 transition-opacity">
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
          )}
        </div>
      </div>
    </div>
  );
}
