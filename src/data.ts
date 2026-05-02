export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  category: string;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    "id": "p1",
    "name": "The Essential Shirt",
    "price": 2199,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2010&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2011&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2012&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2013&auto=format&fit=crop"
    ],
    "colors": [
      "Navy",
      "White",
      "Grey"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Heavyweight",
    "featured": true
  },
  {
    "id": "p2",
    "name": "The Modern Tee",
    "price": 2299,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2020&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2021&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2022&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2023&auto=format&fit=crop"
    ],
    "colors": [
      "Black",
      "Charcoal",
      "White"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "category": "Heavyweight",
    "featured": true
  },
  {
    "id": "p3",
    "name": "The Relaxed Long Sleeve",
    "price": 2999,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2030&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2031&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2032&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2033&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Classic",
    "featured": true
  },
  {
    "id": "p4",
    "name": "The Vintage V-Neck",
    "price": 2699,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2040&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2041&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2042&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2043&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Oversized",
    "featured": true
  },
  {
    "id": "p5",
    "name": "The Signature Shirt",
    "price": 1699,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2050&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2051&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2052&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2053&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "category": "Heavyweight",
    "featured": true
  },
  {
    "id": "p6",
    "name": "The Modern Boxy Tee",
    "price": 1699,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2060&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2061&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2062&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2063&auto=format&fit=crop"
    ],
    "colors": [
      "Olive",
      "Sand",
      "White",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Heavyweight",
    "featured": true
  },
  {
    "id": "p7",
    "name": "The Modern Boxy Tee",
    "price": 1599,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2071&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2072&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2073&auto=format&fit=crop"
    ],
    "colors": [
      "Navy",
      "White",
      "Grey"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Oversized",
    "featured": true
  },
  {
    "id": "p8",
    "name": "The Signature Drop Shoulder",
    "price": 2799,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2080&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2081&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2082&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2083&auto=format&fit=crop"
    ],
    "colors": [
      "Grey",
      "White",
      "Navy"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "category": "Premium",
    "featured": true
  },
  {
    "id": "p9",
    "name": "The Classic V-Neck",
    "price": 2199,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2090&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2091&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2092&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2093&auto=format&fit=crop"
    ],
    "colors": [
      "Olive",
      "Sand",
      "White",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Classic",
    "featured": false
  },
  {
    "id": "p10",
    "name": "The Lightweight Mock Neck",
    "price": 3199,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2100&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2101&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2102&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2103&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Oversized",
    "featured": false
  },
  {
    "id": "p11",
    "name": "The Athletic Boxy Tee",
    "price": 1499,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2110&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2111&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2112&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2113&auto=format&fit=crop"
    ],
    "colors": [
      "Grey",
      "White",
      "Navy"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "category": "Premium",
    "featured": false
  },
  {
    "id": "p12",
    "name": "The Classic Henley",
    "price": 2299,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2120&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2121&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2122&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2123&auto=format&fit=crop"
    ],
    "colors": [
      "Black",
      "Charcoal",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Classic",
    "featured": false
  },
  {
    "id": "p13",
    "name": "The Premium Drop Shoulder",
    "price": 1999,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2130&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2131&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2132&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2133&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Heavyweight",
    "featured": false
  },
  {
    "id": "p14",
    "name": "The Relaxed Tee",
    "price": 1499,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2140&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2141&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2142&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=2143&auto=format&fit=crop"
    ],
    "colors": [
      "Grey",
      "White",
      "Navy"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Premium",
    "featured": false
  },
  {
    "id": "p15",
    "name": "The Relaxed Mock Neck",
    "price": 2399,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2150&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2151&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2152&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2153&auto=format&fit=crop"
    ],
    "colors": [
      "Olive",
      "Sand",
      "White",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "category": "Premium",
    "featured": false
  },
  {
    "id": "p16",
    "name": "The Relaxed Boxy Tee",
    "price": 1499,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2160&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2161&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2162&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2163&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Classic",
    "featured": false
  },
  {
    "id": "p17",
    "name": "The Classic Drop Shoulder",
    "price": 2299,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2170&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2171&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2172&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2173&auto=format&fit=crop"
    ],
    "colors": [
      "Navy",
      "White",
      "Grey"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "category": "Heavyweight",
    "featured": false
  },
  {
    "id": "p18",
    "name": "The Relaxed Boxy Tee",
    "price": 1599,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?q=80&w=2180&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?q=80&w=2181&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?q=80&w=2182&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?q=80&w=2183&auto=format&fit=crop"
    ],
    "colors": [
      "Black",
      "Charcoal",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Heavyweight",
    "featured": false
  },
  {
    "id": "p19",
    "name": "The Athletic Tee",
    "price": 2799,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2190&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2191&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2192&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2193&auto=format&fit=crop"
    ],
    "colors": [
      "Black",
      "Charcoal",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Heavyweight",
    "featured": false
  },
  {
    "id": "p20",
    "name": "The Classic Crew",
    "price": 1799,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2201&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2202&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=2203&auto=format&fit=crop"
    ],
    "colors": [
      "Black",
      "Charcoal",
      "White"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Premium",
    "featured": false
  },
  {
    "id": "p21",
    "name": "The Classic Shirt",
    "price": 1499,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2210&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2211&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2212&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2213&auto=format&fit=crop"
    ],
    "colors": [
      "Navy",
      "White",
      "Grey"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Premium",
    "featured": false
  },
  {
    "id": "p22",
    "name": "The Classic Muscle Tee",
    "price": 1999,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2220&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2221&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2222&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2223&auto=format&fit=crop"
    ],
    "colors": [
      "Navy",
      "White",
      "Grey"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Oversized",
    "featured": false
  },
  {
    "id": "p23",
    "name": "The Textured Tee",
    "price": 3399,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2230&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2231&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2232&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=2233&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Heavyweight",
    "featured": false
  },
  {
    "id": "p24",
    "name": "The Everyday Boxy Tee",
    "price": 2199,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2240&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2241&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2242&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2243&auto=format&fit=crop"
    ],
    "colors": [
      "Navy",
      "White",
      "Grey"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Classic",
    "featured": false
  },
  {
    "id": "p25",
    "name": "The Classic Henley",
    "price": 1699,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2250&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2251&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2252&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2253&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Oversized",
    "featured": false
  },
  {
    "id": "p26",
    "name": "The Essential Crew",
    "price": 2499,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2260&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2261&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2262&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2263&auto=format&fit=crop"
    ],
    "colors": [
      "Navy",
      "White",
      "Grey"
    ],
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "category": "Heavyweight",
    "featured": false
  },
  {
    "id": "p27",
    "name": "The Everyday Crew",
    "price": 2899,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2270&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2271&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2272&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2273&auto=format&fit=crop"
    ],
    "colors": [
      "Navy",
      "White",
      "Grey"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Heavyweight",
    "featured": false
  },
  {
    "id": "p28",
    "name": "The Essential Muscle Tee",
    "price": 2999,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2280&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2281&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2282&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2283&auto=format&fit=crop"
    ],
    "colors": [
      "Olive",
      "Sand",
      "White",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "category": "Heavyweight",
    "featured": false
  },
  {
    "id": "p29",
    "name": "The Heavyweight Drop Shoulder",
    "price": 2099,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2290&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2291&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2292&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=2293&auto=format&fit=crop"
    ],
    "colors": [
      "Grey",
      "White",
      "Navy"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Premium",
    "featured": false
  },
  {
    "id": "p30",
    "name": "The Vintage Mock Neck",
    "price": 2399,
    "description": "Crafted for comfort, structure, and endurance. The perfect addition to your wardrobe.",
    "images": [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2300&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2301&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2302&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=2303&auto=format&fit=crop"
    ],
    "colors": [
      "White",
      "Black"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "category": "Classic",
    "featured": false
  }
];
