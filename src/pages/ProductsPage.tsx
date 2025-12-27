import { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Modal, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { BsCheckCircle, BsHeart, BsHeartFill, BsStar, BsStarFill, BsEye, BsCart } from 'react-icons/bs';
import { AiOutlineArrowRight } from 'react-icons/ai';
import MetaTag from '../components/MetaTag';

interface ProductMetadata {
  dimension?: string;
  material?: string;
  usage?: string;
  packageFor?: string;
  colours?: string[];
}

interface ProductImage {
  id: string;
  src: string;
  alt: string;
  metadata: ProductMetadata;
}

interface ProductSpecs {
  [key: string]: string | undefined;
}

interface Product {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  image: string;
  images?: ProductImage[];
  specs: ProductSpecs;
  rating?: number;
  reviews?: number;
  price?: string;
  badge?: string;
  industries?: string[];
  applications?: string[];
  customizable?: boolean;
  reviews_data?: Array<{ name: string; rating: number; comment: string }>;
  availability?: 'in-stock' | 'limited' | 'custom-made';
  minOrderQty?: number;
}

const ProductsPage = () => {
  const [activeDivision, setActiveDivision] = useState('paper');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);
  const [selectedProductImage, setSelectedProductImage] = useState<{ productId: string; imageId: string } | null>(null);
  const [compareProducts, setCompareProducts] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [priceFilter, setPriceFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [showInquireModal, setShowInquireModal] = useState(false);
  const [inquireProductId, setInquireProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [modalTab, setModalTab] = useState('overview');

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const divisions = [
    {
      id: 'paper',
      name: 'Paper Division',
      icon: '📄',
      description: 'Premium paper-based packaging solutions for corner and edge protection',
    },
    {
      id: 'plastic',
      name: 'Plastic Division',
      icon: '♻️',
      description: 'Durable and reusable polypropylene bins and boxes for industrial use',
    },
    {
      id: 'led',
      name: 'LED Division',
      icon: '💡',
      description: 'Advanced LED lighting solutions for warehouse and industrial applications',
    },
  ];

  const industries = [
    { id: 'all', name: '🏭 All Industries', count: 0 },
    { id: 'food', name: '🍔 Food & FMCG', count: 0 },
    { id: 'electronics', name: '📱 Electronics & Mobile', count: 0 },
    { id: 'pharma', name: '💊 Pharma & Healthcare', count: 0 },
    { id: 'automotive', name: '🚗 Automotive & Tier Suppliers', count: 0 },
    { id: 'ecommerce', name: '📦 E-commerce & Logistics', count: 0 },
  ];

  const products: { paper: Product[]; plastic: Product[]; led: Product[] } = {
    paper: [
      {
        id: 'edgeprotector',
        title: 'Paper Edge Protector',
        category: 'Edge Protection',
        description: 'Provides corner reinforcement and protection for packages during transit',
        details: [
          '100% recyclable material',
          'Customizable sizes',
          'ISO Certified',
          'Multiple thickness options',
        ],
        image: '/images/products/paper/paper-edge-protectors.jpeg',
        images: [
          {
            id: 'edge-1',
            src: '/images/products/paper/paper-edge-protectors.jpeg',
            alt: 'Paper Edge Protector View 1',
            metadata: {
              dimension: '(25×25) to (100×100) mm',
              material: 'Kraft Paper Board',
              usage: 'Edge protector for export palletising, corrugated boxes edge protector/vertical reinforcement and improve static loads',
              packageFor: 'Electronics, Automobile, Fragile Handicrafts',
              colours: ['Natural Brown', 'White', 'Dark Brown'],
            },
          },
          {
            id: 'edge-2',
            src: '/images/products/paper/brown-edge-protector.jpg',
            alt: 'Paper Edge Protector View 2',
            metadata: {
              dimension: '(30×30) to (120×120) mm',
              material: 'Kraft Paper Board',
              usage: 'Heavy-duty edge protector for industrial applications and stacking',
              packageFor: 'Automotive Parts, Heavy Machinery, Industrial Components',
              colours: ['Natural Brown', 'Dark Brown'],
            },
          },
        ],
        specs: {
          'Material': 'Corrugated Paper',
          'Thickness': '3-5mm',
          'Recyclable': 'Yes',
          'Customization': 'Available',
        },
        rating: 4.8,
        reviews: 45,
        price: 'Custom Quote',
        badge: 'Best Seller',
        industries: ['electronics', 'automotive', 'food'],
        applications: [
          'Protects products from damage during shipping',
          'Prevents shifting and movement inside cartons',
          'Reduces need for additional filler materials',
          'Improves stacking strength on pallets',
        ],
        customizable: true,
        reviews_data: [
          { name: 'Rajesh Kumar', rating: 5, comment: 'Excellent quality and very cost-effective. Our shipment damage reduced by 40%.' },
          { name: 'Priya Singh', rating: 4.5, comment: 'Good product, fast delivery. Would like faster response on custom quotes.' },
          { name: 'Amit Patel', rating: 5, comment: 'Best packaging solution for electronics. Highly recommended!' },
        ],
        availability: 'in-stock',
        minOrderQty: 500,
      },
      {
        id: 'angleboardpaper',
        title: 'Paper Angle Board',
        category: 'Structural Support',
        description: 'Professional grade paper angle boards for safe corner and edge protection',
        details: [
          'Structural reinforcement',
          'Eco-friendly construction',
          'Cost-effective solution',
          'Lightweight yet strong',
        ],
        image: '/images/products/paper/kraft-paper-angle-board.jpg',
        images: [
          {
            id: 'angle-1',
            src: '/images/products/paper/kraft-paper-angle-board.jpg',
            alt: 'Paper Angle Board View 1',
            metadata: {
              dimension: '(35×35) to (150×150) mm',
              material: 'Kraft Paper Board',
              usage: 'Corner protection and structural reinforcement for boxes and shipping containers',
              packageFor: 'Furniture, Glass Products, Electronics, Heavy Goods',
              colours: ['Natural Brown', 'White'],
            },
          },
          {
            id: 'angle-2',
            src: '/images/products/paper/angle-board-2.jpg',
            alt: 'Paper Angle Board View 2',
            metadata: {
              dimension: '(50×50) to (200×200) mm',
              material: 'Double Wall Kraft Paper',
              usage: 'Heavy-duty corner bracing for pallet wrapping and export shipments',
              packageFor: 'Large Machinery, Construction Materials, Industrial Equipment',
              colours: ['Natural Brown'],
            },
          },
          {
            id: 'angle-3',
            src: '/images/products/paper/angle-board-3.jpg',
            alt: 'Paper Angle Board View 3',
            metadata: {
              dimension: '(25×25) to (75×75) mm',
              material: 'Single Wall Kraft Paper',
              usage: 'Lightweight corner protection for domestic and light industrial use',
              packageFor: 'Small Electronics, Household Items, Books',
              colours: ['Natural Brown', 'White', 'Dark Brown'],
            },
          },
        ],
        specs: {
          'Material': 'Kraft Paper',
          'Angle': '90 Degrees',
          'Eco-Friendly': 'Yes',
          'Bulk Orders': 'Available',
        },
        rating: 4.6,
        reviews: 32,
        price: 'Custom Quote',
        industries: ['furniture', 'electronics', 'automotive'],
        applications: [
          'Corner protection for furniture shipments',
          'Edge reinforcement for glass products',
          'Pallet stabilization',
          'Export packaging support',
        ],
        customizable: true,
        reviews_data: [
          { name: 'Vikram Reddy', rating: 5, comment: 'Perfect for our furniture exports. Great quality at competitive pricing.' },
          { name: 'Neha Sharma', rating: 4, comment: 'Good product. Packaging could be improved for bulk orders.' },
        ],
        availability: 'in-stock',
        minOrderQty: 1000,
      },
    ],
    plastic: [
      {
        id: 'ppbox',
        title: 'PP Reusable Box',
        category: 'Storage & Transport',
        description: 'Durable and reusable polypropylene bins and boxes for industrial storage and transport',
        details: [
          '100% reusable and recyclable',
          'High impact resistance',
          'Stackable design',
          'Long service life',
        ],
        image: '/images/products/plastic/PPcorrugatedbin.jpg',
        images: [
          {
            id: 'ppbox-1',
            src: '/images/products/plastic/PPcorrugatedbin.jpg',
            alt: 'PP Reusable Box View 1',
            metadata: {
              dimension: '200×300×150 mm to 600×400×300 mm',
              material: 'Virgin Polypropylene (PP)',
              usage: 'Industrial storage, parts organization, inventory management, and multi-trip transportation',
              packageFor: 'Automotive Parts, Electronics, Manufacturing Components, Logistics',
              colours: ['Blue', 'Red', 'Green', 'Natural', 'Black'],
            },
          },
          {
            id: 'ppbox-2',
            src: '/images/products/plastic/ESDppbin1edited.jpg',
            alt: 'PP Reusable Box View 2',
            metadata: {
              dimension: '300×400×200 mm to 800×600×400 mm',
              material: 'Recycled Polypropylene',
              usage: 'Heavy-duty transport boxes for logistics, warehousing, and inter-factory movement',
              packageFor: 'Heavy Industrial Equipment, Large Assemblies, Bulk Components',
              colours: ['Gray', 'Natural', 'Black'],
            },
          },
        ],
        specs: {
          'Material': 'Polypropylene (PP)',
          'Reusable': 'Yes',
          'Stackable': 'Yes',
          'Color Options': 'Multiple',
        },
        rating: 4.9,
        reviews: 67,
        price: 'Custom Quote',
        badge: 'Top Rated',
        industries: ['automotive', 'electronics', 'ecommerce'],
        applications: [
          'Parts storage and organization',
          'Multi-trip transportation',
          'Warehouse inventory management',
          'Inter-factory logistics',
        ],
        customizable: true,
        reviews_data: [
          { name: 'Suresh Kumar', rating: 5, comment: 'Excellent quality PP boxes. Reduced our logistics cost significantly with reusable design.' },
          { name: 'Deepak Singh', rating: 5, comment: 'Best investment for our automotive supply chain. Very durable!' },
          { name: 'Anjali Verma', rating: 4.5, comment: 'Good quality, but delivery time could be faster.' },
        ],
        availability: 'limited',
        minOrderQty: 100,
      },
      {
        id: 'ppbin-nestable',
        title: 'Nestable PP Bin',
        category: 'Space-Saving Storage',
        description: 'Space-efficient nestable PP bins that collapse for easy storage when empty',
        details: [
          'Nests when empty',
          'Saves storage space',
          'Optimal for logistics',
          'Durable construction',
        ],
        image: '/images/products/plastic/ppcorrugatedcollapsablebinedited.jpg',
        images: [
          {
            id: 'nestable-1',
            src: '/images/products/plastic/ppcorrugatedcollapsablebinedited.jpg',
            alt: 'Nestable PP Bin View 1',
            metadata: {
              dimension: '250×350×150 mm (assembled) - 250×350×30 mm (nested)',
              material: 'Virgin Polypropylene',
              usage: 'Cost-effective reverse logistics, space-saving storage, and seasonal storage solutions',
              packageFor: 'Food Industry, FMCG, Retail, E-commerce Logistics',
              colours: ['Blue', 'Red', 'Gray', 'Natural'],
            },
          },
          {
            id: 'nestable-2',
            src: '/images/products/plastic/IMG_1182.jpg',
            alt: 'Nestable PP Bin View 2',
            metadata: {
              dimension: '400×600×200 mm (assembled) - 400×600×40 mm (nested)',
              material: 'High-Density Polypropylene',
              usage: 'Large volume reverse logistics for bulk goods and heavy items with minimum transport cost',
              packageFor: 'Automotive Suppliers, Heavy Manufacturing, Wholesale Distribution',
              colours: ['Blue', 'Gray', 'Black'],
            },
          },
        ],
        specs: {
          'Type': 'Nestable',
          'Material': 'PP',
          'Space Saving': 'Yes',
        },
        rating: 4.6,
        reviews: 41,
        price: 'Custom Quote',
        availability: 'in-stock',
        minOrderQty: 200,
        industries: ['ecommerce', 'automotive', 'food'],
        applications: [
          'Cost-effective reverse logistics',
          'Space-saving storage solutions',
          'Seasonal storage for retail',
          'Multi-trip transportation',
        ],
        customizable: false,
        reviews_data: [
          { name: 'Vivek Goel', rating: 5, comment: 'Space-saving design is perfect for our logistics operations.' },
          { name: 'Shruti Desai', rating: 4.5, comment: 'Good quality. Pricing could be better for bulk orders.' },
        ],
      },
    ],
    led: [
      {
        id: 'led-warehouse',
        title: 'Warehouse LED Lighting',
        category: 'Industrial Lighting',
        description: 'High-efficiency LED lighting systems for warehouse and industrial facility illumination',
        details: [
          '80+ CRI color rendering',
          'Energy efficient (60% savings)',
          '50,000 hour lifespan',
          'Motion sensor compatible',
        ],
        image: '/images/products/led/DSC06864.jpg',
        images: [
          {
            id: 'led-1',
            src: '/images/products/led/DSC06864.jpg',
            alt: 'Warehouse LED Lighting View 1',
            metadata: {
              dimension: '600×600×100 mm (fixture size)',
              material: 'Aluminum Housing, Tempered Glass',
              usage: 'General warehouse illumination, storage area lighting, and facility-wide lighting solutions',
              packageFor: 'Warehouses, Distribution Centers, Industrial Facilities, Manufacturing Plants',
              colours: ['Aluminum Silver', 'White', 'Matte Black'],
            },
          },
          {
            id: 'led-2',
            src: '/images/products/led/DSC06859.jpg',
            alt: 'Warehouse LED Lighting View 2',
            metadata: {
              dimension: '800×800×120 mm (high-bay fixture)',
              material: 'Die-cast Aluminum, Polycarbonate Lens',
              usage: 'High-ceiling warehouse lighting, outdoor industrial areas, and specialized facilities',
              packageFor: 'Large Warehouses, Sports Facilities, Outdoor Industrial Areas, Cold Storage',
              colours: ['Aluminum', 'Matte Black'],
            },
          },
        ],
        specs: {
          'Wattage': '50-200W',
          'Color Temp': '4000-5000K',
          'Efficiency': '140 Lm/W',
          'Warranty': '5 Years',
        },
        rating: 4.7,
        reviews: 56,
        price: 'Custom Quote',
        badge: 'Best Value',
        industries: ['automotive', 'ecommerce', 'pharma'],
        applications: [
          'Warehouse and storage facility lighting',
          'Cold storage illumination',
          'Industrial facility lighting',
          'High-bay industrial spaces',
        ],
        customizable: true,
        reviews_data: [
          { name: 'Raj Kumar', rating: 5, comment: 'Excellent LED lights! Great energy savings and superior quality.' },
          { name: 'Priya Singh', rating: 4.5, comment: 'Good quality but installation took longer than expected.' },
          { name: 'Arun Patel', rating: 5, comment: 'Best LED solution for our warehouse. Highly recommend!' },
        ],
        availability: 'custom-made',
        minOrderQty: 10,
      },
    ],
  };

  const currentProducts: Product[] = products[activeDivision as keyof typeof products];
  
  // Filter and Sort products
  let filteredProducts = [...currentProducts];

  // Apply search filter
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter((p) =>
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.details.some((d) => d.toLowerCase().includes(query))
    );
  }

  // Apply industry filter
  if (selectedIndustry !== 'all') {
    filteredProducts = filteredProducts.filter((p) =>
      p.industries?.includes(selectedIndustry)
    );
  }

  // Apply price filter
  if (priceFilter !== 'all') {
    filteredProducts = filteredProducts.filter(() => true);
  }

  // Apply rating filter
  if (ratingFilter !== 'all') {
    const minRating = parseFloat(ratingFilter);
    filteredProducts = filteredProducts.filter((p) => (p.rating || 0) >= minRating);
  }

  // Apply sorting
  const sortedProducts = filteredProducts.sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'newest':
        return 0; // Would need date field for this
      case 'reviews':
        return (b.reviews || 0) - (a.reviews || 0);
      default: // popularity
        return (b.reviews || 0) - (a.reviews || 0);
    }
  });

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleCompare = (productId: string) => {
    setCompareProducts((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        return prev; // Max 3 products to compare
      }
      return [...prev, productId];
    });
  };

  const handleInquire = (productId: string) => {
    setInquireProductId(productId);
    setShowInquireModal(true);
  };

  const renderStars = (rating: number = 4.5) => {
    const fullStars = Math.floor(rating);
    return (
      <div style={{ display: 'flex', gap: '0.2rem', alignItems: 'center' }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ color: '#ffc107', fontSize: '0.85rem' }}>
            {i < fullStars ? <BsStarFill /> : <BsStar />}
          </span>
        ))}
        <span style={{ fontSize: '0.8rem', color: '#666', marginLeft: '0.5rem' }}>
          ({rating})
        </span>
      </div>
    );
  };

  return (
    <>
      <MetaTag
        title="Products - SAI Super Pack | Kraft Boxes, LED Packaging, Plastic Containers"
        description="Premium industrial packaging: kraft paper boxes, LED packaging, plastic containers. Customizable solutions for Food, Electronics, Pharma, Automotive industries."
        keywords="kraft boxes, LED packaging, plastic containers, custom packaging, industrial packaging, product packaging solutions"
        ogImage="/images/products/led/product-showcase.jpg"
        canonical="https://saisuperpack.in/products"
      />

      {/* Breadcrumb */}
      <div style={{ background: '#f8f9fa', padding: '0.75rem 0', marginTop: '5rem', borderBottom: '1px solid #e5e7eb' }}>
        <Container>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#0056b3' }}>Home</Link>
            <span style={{ margin: '0 0.5rem', color: '#999' }}>/</span>
            <span style={{ color: '#666' }}>Products</span>
            {activeDivision && (
              <>
                <span style={{ margin: '0 0.5rem', color: '#999' }}>/</span>
                <span style={{ color: '#0056b3', fontWeight: 600 }}>
                  {divisions.find(d => d.id === activeDivision)?.name}
                </span>
              </>
            )}
          </div>
        </Container>
      </div>

      {/* Hero Banner */}
      <section style={{ 
        background: 'linear-gradient(135deg, #0056b3 0%, #003d82 100%)', 
        color: 'white', 
        padding: '3rem 0',
        textAlign: 'center',
        marginBottom: '2rem'
      }}>
        <Container>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Premium Industrial Packaging Solutions
          </h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.95 }}>
            Explore our {divisions.length} divisions: Paper, Plastic & LED packaging
          </p>
          
          {/* Quick Stats */}
          <Row className="g-3">
            <Col md={4}>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700 }}>500+</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Products Available</div>
              </div>
            </Col>
            <Col md={4}>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700 }}>50K+</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Orders Delivered</div>
              </div>
            </Col>
            <Col md={4}>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700 }}>15+</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Years of Experience</div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      
      {/* Division Navigation Section */}
      <section style={{ background: '#ffffff', borderBottom: '1px solid #e5e7eb', marginTop: '5rem' }}>
        <Container>
          <div style={{ display: 'flex', gap: '0', borderBottom: '2px solid #e5e7eb' }}>
            {divisions.map((division) => (
              <button
                key={division.id}
                onClick={() => {
                  setActiveDivision(division.id);
                }}
                style={{
                  padding: '1.25rem 2rem',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: activeDivision === division.id ? 700 : 500,
                  color: activeDivision === division.id ? '#0056b3' : '#666',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  borderBottom: activeDivision === division.id ? '3px solid #0056b3' : '3px solid transparent',
                  marginBottom: '-2px',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  if (activeDivision !== division.id) {
                    (e.currentTarget as HTMLButtonElement).style.color = '#0056b3';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeDivision !== division.id) {
                    (e.currentTarget as HTMLButtonElement).style.color = '#666';
                  }
                }}
              >
                <span style={{ marginRight: '0.5rem' }}>{division.icon}</span>
                {division.name}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Main Products Section */}
      <section className="py-5" style={{ background: '#f8f9fa' }}>
        <Container>
          <Row className="g-4">
            {/* Products Grid */}
            <Col lg={12}>
              {/* Search Bar & Industry Filter Section */}
              <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                marginBottom: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              }}>
                {/* Search Bar */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.9rem', fontWeight: 600, color: '#333', display: 'block', marginBottom: '0.75rem' }}>
                    🔍 Search Products
                  </label>
                  <input
                    type="text"
                    placeholder="Search by product name, category, or features..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '0.95rem',
                      transition: 'border-color 0.2s',
                      outlineColor: '#0056b3',
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#0056b3'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>

                {/* Industry Filter */}
                <div>
                  <label style={{ fontSize: '0.9rem', fontWeight: 600, color: '#333', display: 'block', marginBottom: '1rem' }}>
                    🏢 Filter by Industry
                  </label>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '0.75rem',
                  }}>
                    {industries.map((industry) => (
                      <button
                        key={industry.id}
                        onClick={() => setSelectedIndustry(industry.id)}
                        style={{
                          padding: '0.75rem 1rem',
                          border: selectedIndustry === industry.id ? '2px solid #0056b3' : '1px solid #e5e7eb',
                          borderRadius: '8px',
                          background: selectedIndustry === industry.id ? '#e7f1ff' : 'white',
                          color: selectedIndustry === industry.id ? '#0056b3' : '#333',
                          fontWeight: selectedIndustry === industry.id ? 600 : 500,
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                      >
                        {industry.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enhanced Toolbar with Filters & Sort */}
              <div style={{ marginBottom: '2rem' }}>
                {/* Top Bar - Count & Compare Button */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <p style={{ margin: 0, color: '#666', fontWeight: 500 }}>
                      Showing <strong>{sortedProducts.length}</strong> products
                      {compareProducts.length > 0 && (
                        <span style={{ marginLeft: '1rem', color: '#0056b3' }}>
                          | {compareProducts.length} selected for comparison
                        </span>
                      )}
                    </p>
                  </div>
                  {compareProducts.length > 0 && (
                    <Button
                      onClick={() => setShowCompareModal(true)}
                      style={{
                        background: '#28a745',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        fontSize: '0.9rem',
                      }}
                    >
                      Compare ({compareProducts.length})
                    </Button>
                  )}
                </div>

                {/* Filter & Sort Bar */}
                <div
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    background: 'white',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                  }}
                >
                  {/* Sort Dropdown */}
                  <div style={{ minWidth: '180px' }}>
                    <label style={{ fontSize: '0.85rem', color: '#666', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '0.9rem',
                      }}
                    >
                      <option value="popularity">Most Popular</option>
                      <option value="rating">Highest Rated</option>
                      <option value="reviews">Most Reviewed</option>
                      <option value="newest">Newest</option>
                    </select>
                  </div>

                  {/* Rating Filter */}
                  <div style={{ minWidth: '180px' }}>
                    <label style={{ fontSize: '0.85rem', color: '#666', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                      Rating
                    </label>
                    <select
                      value={ratingFilter}
                      onChange={(e) => setRatingFilter(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '0.9rem',
                      }}
                    >
                      <option value="all">All Ratings</option>
                      <option value="4.5">4.5+ Stars</option>
                      <option value="4">4.0+ Stars</option>
                      <option value="3.5">3.5+ Stars</option>
                    </select>
                  </div>

                  {/* Price Filter */}
                  <div style={{ minWidth: '180px' }}>
                    <label style={{ fontSize: '0.85rem', color: '#666', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                      Price Range
                    </label>
                    <select
                      value={priceFilter}
                      onChange={(e) => setPriceFilter(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.5rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '0.9rem',
                      }}
                    >
                      <option value="all">All Prices</option>
                      <option value="low">Budget Friendly</option>
                      <option value="mid">Mid Range</option>
                      <option value="high">Premium</option>
                    </select>
                  </div>

                  {/* Reset Filters */}
                  {(sortBy !== 'popularity' || priceFilter !== 'all' || ratingFilter !== 'all') && (
                    <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                      <Button
                        onClick={() => {
                          setSortBy('popularity');
                          setPriceFilter('all');
                          setRatingFilter('all');
                        }}
                        style={{
                          background: '#6c757d',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          fontSize: '0.9rem',
                        }}
                      >
                        Reset Filters
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Product Grid */}
              <Row className="g-4">
                {sortedProducts.map((product: Product) => (
                  <Col md={6} lg={4} key={product.id}>
                    <div
                      style={{
                        background: '#fff',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: '1px solid #e5e7eb',
                        transition: 'all 0.3s ease',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow =
                          '0 20px 48px rgba(0, 86, 179, 0.15)';
                        (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                      }}
                    >
                      {/* Product Image */}
                      <div
                        style={{
                          position: 'relative',
                          height: '280px',
                          overflow: 'hidden',
                          background: '#f0f0f0',
                        }}
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 0.3s ease',
                          }}
                          onMouseEnter={(e) => {
                            (e.target as HTMLImageElement).style.transform = 'scale(1.08)';
                          }}
                          onMouseLeave={(e) => {
                            (e.target as HTMLImageElement).style.transform = 'scale(1)';
                          }}
                        />

                        {/* Badge */}
                        {product.badge && (
                          <div
                            style={{
                              position: 'absolute',
                              top: '12px',
                              right: '12px',
                              background: 'linear-gradient(135deg, #0056b3, #28a745)',
                              color: 'white',
                              padding: '0.4rem 0.9rem',
                              borderRadius: '20px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                            }}
                          >
                            {product.badge}
                          </div>
                        )}

                        {/* Quick Actions */}
                        <div
                          style={{
                            position: 'absolute',
                            top: '12px',
                            left: '12px',
                            display: 'flex',
                            gap: '0.5rem',
                          }}
                        >
                          <Button
                            size="sm"
                            onClick={() => toggleWishlist(product.id)}
                            style={{
                              background: 'white',
                              border: 'none',
                              color: wishlist.includes(product.id) ? '#dc3545' : '#999',
                              width: '36px',
                              height: '36px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              borderRadius: '50%',
                              transition: 'all 0.3s ease',
                            }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLButtonElement).style.background = '#f0f0f0';
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLButtonElement).style.background = 'white';
                            }}
                          >
                            {wishlist.includes(product.id) ? (
                              <BsHeartFill />
                            ) : (
                              <BsHeart />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            style={{
                              background: 'white',
                              border: 'none',
                              color: '#0056b3',
                              width: '36px',
                              height: '36px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              borderRadius: '50%',
                              transition: 'all 0.3s ease',
                            }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLButtonElement).style.background = '#f0f0f0';
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLButtonElement).style.background = 'white';
                            }}
                          >
                            <BsEye />
                          </Button>
                        </div>

                        {/* Hover Overlay */}
                        <div
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.7) 100%)',
                            padding: '1rem',
                            color: 'white',
                            opacity: 0,
                            transition: 'opacity 0.3s ease',
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.opacity = '1';
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.opacity = '0';
                          }}
                        >
                          <Button
                            style={{
                              background: 'white',
                              color: '#0056b3',
                              border: 'none',
                              fontWeight: 600,
                              width: '100%',
                              padding: '0.6rem',
                            }}
                          >
                            <BsCart style={{ marginRight: '0.5rem' }} />
                            Request Quote
                          </Button>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        {/* Category & Availability */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                          <p
                            style={{
                              fontSize: '0.8rem',
                              color: '#0056b3',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                              margin: 0,
                            }}
                          >
                            {product.category}
                          </p>
                          {/* Availability Badge */}
                          <span
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              padding: '0.3rem 0.6rem',
                              borderRadius: '4px',
                              textTransform: 'capitalize',
                              background:
                                product.availability === 'in-stock'
                                  ? '#d4edda'
                                  : product.availability === 'limited'
                                  ? '#fff3cd'
                                  : '#e2e3e5',
                              color:
                                product.availability === 'in-stock'
                                  ? '#155724'
                                  : product.availability === 'limited'
                                  ? '#856404'
                                  : '#383d41',
                            }}
                          >
                            {product.availability === 'in-stock'
                              ? '✓ In Stock'
                              : product.availability === 'limited'
                              ? '⚠ Limited'
                              : '🎨 Custom'}
                          </span>
                        </div>

                        <h5
                          style={{
                            fontWeight: 700,
                            marginBottom: '0.5rem',
                            color: '#212529',
                            lineHeight: 1.3,
                          }}
                        >
                          {product.title}
                        </h5>

                        <p
                          style={{
                            fontSize: '0.85rem',
                            color: '#666',
                            marginBottom: '0.75rem',
                            lineHeight: 1.5,
                          }}
                        >
                          {product.description}
                        </p>

                        {/* Industries Tags */}
                        {product.industries && product.industries.length > 0 && (
                          <div style={{ marginBottom: '0.75rem' }}>
                            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#666', margin: '0 0 0.4rem 0' }}>
                              Industries:
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                              {product.industries.slice(0, 3).map((industry, idx) => (
                                <span
                                  key={idx}
                                  style={{
                                    fontSize: '0.7rem',
                                    background: '#e7f1ff',
                                    color: '#0056b3',
                                    padding: '0.3rem 0.5rem',
                                    borderRadius: '3px',
                                    fontWeight: 500,
                                    textTransform: 'capitalize',
                                  }}
                                >
                                  {industry.replace(/([a-z])([A-Z])/g, '$1 $2')}
                                </span>
                              ))}
                              {product.industries.length > 3 && (
                                <span
                                  style={{
                                    fontSize: '0.7rem',
                                    background: '#f0f0f0',
                                    color: '#666',
                                    padding: '0.3rem 0.5rem',
                                    borderRadius: '3px',
                                    fontWeight: 500,
                                  }}
                                >
                                  +{product.industries.length - 3}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Rating */}
                        <div style={{ marginBottom: '0.75rem' }}>
                          {renderStars(product.rating)}
                          <p style={{ fontSize: '0.75rem', color: '#999', margin: '0.3rem 0 0 0' }}>
                            {product.reviews} reviews
                          </p>
                        </div>

                        {/* Key Features */}
                        <div style={{ marginBottom: '0.75rem', flex: 1 }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                            {product.details.slice(0, 2).map((detail, idx) => (
                              <p
                                key={idx}
                                style={{
                                  fontSize: '0.8rem',
                                  color: '#666',
                                  margin: 0,
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.5rem',
                                }}
                              >
                                <BsCheckCircle style={{ color: '#28a745', flexShrink: 0 }} />
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>

                        {/* Price Display */}
                        <div style={{ marginBottom: '0.75rem', padding: '0.75rem', background: '#f0f7ff', borderRadius: '6px', textAlign: 'center' }}>
                          <p style={{ fontSize: '0.7rem', color: '#666', margin: '0 0 0.25rem 0', fontWeight: 600 }}>
                            Starting Price
                          </p>
                          <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0056b3', margin: 0 }}>
                            {product.price}
                          </p>
                          {product.minOrderQty && (
                            <p style={{ fontSize: '0.7rem', color: '#999', margin: '0.3rem 0 0 0' }}>
                              MOQ: {product.minOrderQty.toLocaleString()} units
                            </p>
                          )}
                        </div>

                        {/* CTA Buttons */}
                        <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                          {/* Quick Inquiry Button */}
                          <Button
                            onClick={() => handleInquire(product.id)}
                            style={{
                              background: '#ff9800',
                              border: 'none',
                              color: 'white',
                              fontWeight: 600,
                              padding: '0.65rem',
                              borderRadius: '6px',
                              transition: 'all 0.3s ease',
                              fontSize: '0.85rem',
                            }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLButtonElement).style.background = '#fb8c00';
                              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLButtonElement).style.background = '#ff9800';
                              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                            }}
                          >
                            💬 Quick Inquiry
                          </Button>

                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {/* View Details */}
                            <Button
                              style={{
                                background: 'white',
                                border: '2px solid #0056b3',
                                color: '#0056b3',
                                fontWeight: 600,
                                padding: '0.65rem',
                                borderRadius: '6px',
                                flex: 1,
                                transition: 'all 0.3s ease',
                                fontSize: '0.85rem',
                              }}
                              onClick={() => {
                                setExpandedProduct(product.id);
                                setSelectedProductImage({
                                  productId: product.id,
                                  imageId: product.images![0].id,
                                });
                              }}
                              onMouseEnter={(e) => {
                                (e.currentTarget as HTMLButtonElement).style.background = '#0056b3';
                                (e.currentTarget as HTMLButtonElement).style.color = 'white';
                              }}
                              onMouseLeave={(e) => {
                                (e.currentTarget as HTMLButtonElement).style.background = 'white';
                                (e.currentTarget as HTMLButtonElement).style.color = '#0056b3';
                              }}
                            >
                              👁 Details
                            </Button>

                            {/* Compare Button */}
                            <Button
                              onClick={() => toggleCompare(product.id)}
                              style={{
                                background: compareProducts.includes(product.id) ? '#28a745' : 'white',
                                border: '2px solid #28a745',
                                color: compareProducts.includes(product.id) ? 'white' : '#28a745',
                                fontWeight: 600,
                                padding: '0.65rem',
                                borderRadius: '6px',
                                flex: 1,
                                transition: 'all 0.3s ease',
                                fontSize: '0.85rem',
                              }}
                              onMouseEnter={(e) => {
                                if (!compareProducts.includes(product.id)) {
                                  (e.currentTarget as HTMLButtonElement).style.background = '#28a745';
                                  (e.currentTarget as HTMLButtonElement).style.color = 'white';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (!compareProducts.includes(product.id)) {
                                  (e.currentTarget as HTMLButtonElement).style.background = 'white';
                                  (e.currentTarget as HTMLButtonElement).style.color = '#28a745';
                                }
                              }}
                            >
                              ⚖ {compareProducts.includes(product.id) ? 'Added' : 'Compare'}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Bottom CTA */}
      {/* CTA Section */}
      <section className="modern-cta py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={8} className="mb-4 mb-lg-0">
              <h2 className="cta-title">Can't Find What You Need?</h2>
              <p className="cta-subtitle">
                Our expert team is ready to help with custom solutions, bulk orders, and special requests tailored to your needs.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end text-center">
              <Link to="/contact" className="btn-cta-primary">
                Contact Sales <AiOutlineArrowRight />
              </Link>
            </Col>
          </Row>
        </Container>
      </section>
      {/* Image Gallery Modal */}
      {expandedProduct && selectedProductImage && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '2rem',
          }}
          onClick={() => {
            setExpandedProduct(null);
            setSelectedProductImage(null);
          }}
        >
          <div
            style={{
              background: 'white',
              borderRadius: '12px',
              maxWidth: '1200px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              style={{
                padding: '1.5rem',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3 style={{ margin: 0, fontWeight: 700 }}>
                {currentProducts.find((p) => p.id === expandedProduct)?.title}
              </h3>
              <button
                onClick={() => {
                  setExpandedProduct(null);
                  setSelectedProductImage(null);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: '#666',
                }}
              >
                ✕
              </button>
            </div>

            {/* Tab Navigation */}
            <div
              style={{
                display: 'flex',
                gap: '0.5rem',
                padding: '0 1.5rem',
                borderBottom: '1px solid #e5e7eb',
                background: '#f9fafb',
              }}
            >
              {['overview', 'specifications', 'applications', 'reviews', 'customization'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setModalTab(tab)}
                  style={{
                    padding: '1rem 1.5rem',
                    border: 'none',
                    background: modalTab === tab ? 'white' : 'transparent',
                    color: modalTab === tab ? '#0056b3' : '#666',
                    fontWeight: modalTab === tab ? 600 : 500,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    borderBottom: modalTab === tab ? '3px solid #0056b3' : 'none',
                    textTransform: 'capitalize',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (modalTab !== tab) {
                      (e.currentTarget as HTMLButtonElement).style.color = '#0056b3';
                      (e.currentTarget as HTMLButtonElement).style.background = '#f9fafb';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (modalTab !== tab) {
                      (e.currentTarget as HTMLButtonElement).style.color = '#666';
                      (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    }
                  }}
                >
                  {tab === 'overview' && '📋 Overview'}
                  {tab === 'specifications' && '⚙️ Specifications'}
                  {tab === 'applications' && '🏭 Applications'}
                  {tab === 'reviews' && '⭐ Reviews'}
                  {tab === 'customization' && '🎨 Customization'}
                </button>
              ))}
            </div>

            {/* Content */}
            <div style={{ padding: '2rem', flex: 1, overflow: 'auto' }}>
              {/* Overview Tab */}
              {modalTab === 'overview' && (
                <div>
                  <Row className="g-4">
                    <Col lg={6}>
                      {/* Image Gallery */}
                      <div>
                        {selectedProductImage && (
                          <div>
                            <div
                              style={{
                                background: '#f9fafb',
                                borderRadius: '8px',
                                padding: '1rem',
                                marginBottom: '1rem',
                                minHeight: '400px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <img
                                src={
                                  currentProducts
                                    .find((p) => p.id === expandedProduct)
                                    ?.images?.find((i) => i.id === selectedProductImage.imageId)?.src ||
                                  currentProducts.find((p) => p.id === expandedProduct)?.image
                                }
                                alt="Product"
                                style={{
                                  maxWidth: '100%',
                                  maxHeight: '100%',
                                  borderRadius: '4px',
                                }}
                              />
                            </div>

                            {/* Image Thumbnails */}
                            {currentProducts.find((p) => p.id === expandedProduct)?.images &&
                              currentProducts.find((p) => p.id === expandedProduct)!.images!.length > 1 && (
                                <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
                                  {currentProducts
                                    .find((p) => p.id === expandedProduct)
                                    ?.images?.map((img) => (
                                      <div
                                        key={img.id}
                                        onClick={() =>
                                          setSelectedProductImage({
                                            productId: expandedProduct,
                                            imageId: img.id,
                                          })
                                        }
                                        style={{
                                          width: '80px',
                                          height: '80px',
                                          borderRadius: '4px',
                                          overflow: 'hidden',
                                          cursor: 'pointer',
                                          border:
                                            selectedProductImage.imageId === img.id
                                              ? '3px solid #0056b3'
                                              : '1px solid #e5e7eb',
                                        }}
                                      >
                                        <img
                                          src={img.src}
                                          alt={img.alt}
                                          style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                          }}
                                        />
                                      </div>
                                    ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </Col>
                    <Col lg={6}>
                      {/* Product Info */}
                      <div>
                        <h4 style={{ fontWeight: 700, marginBottom: '1rem', color: '#0056b3' }}>
                          Product Overview
                        </h4>
                        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                          {currentProducts.find((p) => p.id === expandedProduct)?.description}
                        </p>

                        {/* Key Features */}
                        <div style={{ marginBottom: '1.5rem' }}>
                          <h6 style={{ fontWeight: 700, marginBottom: '0.75rem', color: '#212529' }}>
                            Key Features:
                          </h6>
                          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#666' }}>
                            {currentProducts
                              .find((p) => p.id === expandedProduct)
                              ?.details.map((detail, idx) => (
                                <li key={idx} style={{ marginBottom: '0.5rem' }}>
                                  {detail}
                                </li>
                              ))}
                          </ul>
                        </div>

                        {/* Rating & Reviews */}
                        <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                            <div style={{ fontSize: '1.2rem' }}>
                              {renderStars(currentProducts.find((p) => p.id === expandedProduct)?.rating)}
                            </div>
                            <span style={{ color: '#666', fontSize: '0.9rem' }}>
                              {currentProducts.find((p) => p.id === expandedProduct)?.rating} ({currentProducts.find((p) => p.id === expandedProduct)?.reviews} reviews)
                            </span>
                          </div>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              )}

              {/* Specifications Tab */}
              {modalTab === 'specifications' && (
                <div>
                  {selectedProductImage && (
                    <div>
                      <h4 style={{ fontWeight: 700, marginBottom: '1.5rem', color: '#0056b3' }}>
                        Detailed Specifications
                      </h4>

                      {currentProducts
                        .find((p) => p.id === expandedProduct)
                        ?.images?.find((i) => i.id === selectedProductImage.imageId)?.metadata && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                          {/* Dimension */}
                          <div style={{ borderLeft: '4px solid #0056b3', paddingLeft: '1rem' }}>
                            <h6 style={{ fontWeight: 700, marginBottom: '0.5rem', color: '#212529' }}>
                              📐 Dimension
                            </h6>
                            <p style={{ margin: 0, color: '#666', lineHeight: 1.6 }}>
                              {
                                currentProducts
                                  .find((p) => p.id === expandedProduct)
                                  ?.images?.find((i) => i.id === selectedProductImage.imageId)?.metadata
                                  .dimension
                              }
                            </p>
                          </div>

                          {/* Material */}
                          <div style={{ borderLeft: '4px solid #28a745', paddingLeft: '1rem' }}>
                            <h6 style={{ fontWeight: 700, marginBottom: '0.5rem', color: '#212529' }}>
                              🔬 Material
                            </h6>
                            <p style={{ margin: 0, color: '#666', lineHeight: 1.6 }}>
                              {
                                currentProducts
                                  .find((p) => p.id === expandedProduct)
                                  ?.images?.find((i) => i.id === selectedProductImage.imageId)?.metadata
                                  .material
                              }
                            </p>
                          </div>

                          {/* Usage */}
                          <div style={{ borderLeft: '4px solid #fd7e14', paddingLeft: '1rem' }}>
                            <h6 style={{ fontWeight: 700, marginBottom: '0.5rem', color: '#212529' }}>
                              💡 Usage
                            </h6>
                            <p style={{ margin: 0, color: '#666', lineHeight: 1.6 }}>
                              {
                                currentProducts
                                  .find((p) => p.id === expandedProduct)
                                  ?.images?.find((i) => i.id === selectedProductImage.imageId)?.metadata
                                  .usage
                              }
                            </p>
                          </div>

                          {/* Package For */}
                          <div style={{ borderLeft: '4px solid #6f42c1', paddingLeft: '1rem' }}>
                            <h6 style={{ fontWeight: 700, marginBottom: '0.5rem', color: '#212529' }}>
                              📦 Suitable For
                            </h6>
                            <p style={{ margin: 0, color: '#666', lineHeight: 1.6 }}>
                              {
                                currentProducts
                                  .find((p) => p.id === expandedProduct)
                                  ?.images?.find((i) => i.id === selectedProductImage.imageId)?.metadata
                                  .packageFor
                              }
                            </p>
                          </div>

                          {/* Colours */}
                          {currentProducts
                            .find((p) => p.id === expandedProduct)
                            ?.images?.find((i) => i.id === selectedProductImage.imageId)?.metadata
                            .colours && (
                            <div style={{ borderLeft: '4px solid #dc3545', paddingLeft: '1rem' }}>
                              <h6 style={{ fontWeight: 700, marginBottom: '0.5rem', color: '#212529' }}>
                                🎨 Available Colours
                              </h6>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {currentProducts
                                  .find((p) => p.id === expandedProduct)
                                  ?.images?.find((i) => i.id === selectedProductImage.imageId)?.metadata
                                  .colours?.map((color, idx) => (
                                    <span
                                      key={idx}
                                      style={{
                                        background: '#0056b3',
                                        color: 'white',
                                        padding: '0.4rem 0.8rem',
                                        borderRadius: '4px',
                                        fontSize: '0.85rem',
                                        fontWeight: 500,
                                      }}
                                    >
                                      {color}
                                    </span>
                                  ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Applications Tab */}
              {modalTab === 'applications' && (
                <div>
                  <h4 style={{ fontWeight: 700, marginBottom: '1.5rem', color: '#0056b3' }}>
                    Industry Applications
                  </h4>

                  <Row className="g-3">
                    <Col md={6}>
                      <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '8px' }}>
                        <h6 style={{ fontWeight: 700, marginBottom: '1rem', color: '#212529' }}>
                          💼 Suitable Industries
                        </h6>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {currentProducts
                            .find((p) => p.id === expandedProduct)
                            ?.industries?.map((industry, idx) => (
                              <span
                                key={idx}
                                style={{
                                  background: '#0056b3',
                                  color: 'white',
                                  padding: '0.5rem 0.75rem',
                                  borderRadius: '4px',
                                  fontSize: '0.9rem',
                                  fontWeight: 500,
                                  textTransform: 'capitalize',
                                }}
                              >
                                • {industry.replace(/([a-z])([A-Z])/g, '$1 $2')}
                              </span>
                            ))}
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '8px' }}>
                        <h6 style={{ fontWeight: 700, marginBottom: '1rem', color: '#212529' }}>
                          🎯 Specific Applications
                        </h6>
                        <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#666' }}>
                          {currentProducts
                            .find((p) => p.id === expandedProduct)
                            ?.applications?.map((app, idx) => (
                              <li key={idx} style={{ marginBottom: '0.5rem' }}>
                                {app}
                              </li>
                            ))}
                        </ul>
                      </div>
                    </Col>
                  </Row>
                </div>
              )}

              {/* Reviews Tab */}
              {modalTab === 'reviews' && (
                <div>
                  <h4 style={{ fontWeight: 700, marginBottom: '1.5rem', color: '#0056b3' }}>
                    Customer Reviews
                  </h4>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {currentProducts
                      .find((p) => p.id === expandedProduct)
                      ?.reviews_data?.map((review, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '1rem',
                            border: '1px solid #e5e7eb',
                            borderRadius: '8px',
                            background: '#f9fafb',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'start',
                              marginBottom: '0.5rem',
                            }}
                          >
                            <strong style={{ color: '#212529' }}>{review.name}</strong>
                            <span style={{ color: '#ffc107' }}>
                              {renderStars(review.rating)}
                            </span>
                          </div>
                          <p style={{ margin: 0, color: '#666', fontSize: '0.95rem' }}>
                            {review.comment}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Customization Tab */}
              {modalTab === 'customization' && (
                <div>
                  <h4 style={{ fontWeight: 700, marginBottom: '1.5rem', color: '#0056b3' }}>
                    🎨 Customization Options
                  </h4>

                  {currentProducts.find((p) => p.id === expandedProduct)?.customizable ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ padding: '1rem', background: '#e7f1ff', borderRadius: '8px', border: '2px solid #0056b3' }}>
                        <p style={{ margin: 0, color: '#0056b3', fontWeight: 600 }}>
                          ✓ This product is fully customizable
                        </p>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {['Dimensions', 'Colors', 'Materials', 'Branding/Logo', 'Packaging'].map((option, idx) => (
                          <div
                            key={idx}
                            style={{
                              padding: '0.75rem 1rem',
                              background: '#f9fafb',
                              borderRadius: '6px',
                              border: '1px solid #e5e7eb',
                              fontSize: '0.9rem',
                              color: '#666',
                            }}
                          >
                            ☑ {option}
                          </div>
                        ))}
                      </div>

                      <Button
                        onClick={() => {
                          setShowInquireModal(true);
                          setInquireProductId(expandedProduct);
                          setExpandedProduct(null);
                        }}
                        style={{
                          background: '#0056b3',
                          border: 'none',
                          padding: '0.75rem 1.5rem',
                          marginTop: '1rem',
                        }}
                      >
                        Request Custom Quote
                      </Button>
                    </div>
                  ) : (
                    <div style={{ padding: '1.5rem', background: '#fff3cd', borderRadius: '8px', border: '1px solid #ffc107' }}>
                      <p style={{ margin: 0, color: '#856404' }}>
                        This product is not available for customization. Please contact sales for alternative options.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer - Sticky CTA */}
            <div
              style={{
                padding: '1.5rem',
                borderTop: '1px solid #e5e7eb',
                background: '#f9fafb',
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#666', fontWeight: 600 }}>
                  Interested in this product?
                </p>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: '#999' }}>
                  Get a custom quote or request a demo
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Button
                  onClick={() => {
                    setShowInquireModal(true);
                    setInquireProductId(expandedProduct);
                  }}
                  style={{
                    background: '#ff9800',
                    border: 'none',
                    color: 'white',
                    padding: '0.65rem 1.5rem',
                    fontWeight: 600,
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = '#fb8c00';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = '#ff9800';
                  }}
                >
                  💬 Quick Inquiry
                </Button>
                <Button
                  onClick={() => toggleCompare(expandedProduct!)}
                  style={{
                    background: compareProducts.includes(expandedProduct!) ? '#28a745' : 'white',
                    border: '2px solid #28a745',
                    color: compareProducts.includes(expandedProduct!) ? 'white' : '#28a745',
                    padding: '0.65rem 1.5rem',
                    fontWeight: 600,
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                  }}
                  onMouseEnter={(e) => {
                    if (!compareProducts.includes(expandedProduct!)) {
                      (e.currentTarget as HTMLButtonElement).style.background = '#28a745';
                      (e.currentTarget as HTMLButtonElement).style.color = 'white';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!compareProducts.includes(expandedProduct!)) {
                      (e.currentTarget as HTMLButtonElement).style.background = 'white';
                      (e.currentTarget as HTMLButtonElement).style.color = '#28a745';
                    }
                  }}
                >
                  ⚖ {compareProducts.includes(expandedProduct!) ? 'Added' : 'Compare'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compare Products Modal */}
      <Modal show={showCompareModal} onHide={() => setShowCompareModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Compare Products ({compareProducts.length})</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {compareProducts.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#666' }}>No products selected for comparison</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #0056b3' }}>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700 }}>Feature</th>
                    {currentProducts
                      .filter((p) => compareProducts.includes(p.id))
                      .map((p) => (
                        <th key={p.id} style={{ padding: '1rem', textAlign: 'center', fontWeight: 700 }}>
                          {p.title}
                        </th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Price</td>
                    {currentProducts
                      .filter((p) => compareProducts.includes(p.id))
                      .map((p) => (
                        <td key={p.id} style={{ padding: '0.75rem', textAlign: 'center' }}>
                          {p.price}
                        </td>
                      ))}
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Rating</td>
                    {currentProducts
                      .filter((p) => compareProducts.includes(p.id))
                      .map((p) => (
                        <td key={p.id} style={{ padding: '0.75rem', textAlign: 'center' }}>
                          {renderStars(p.rating)}
                        </td>
                      ))}
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Category</td>
                    {currentProducts
                      .filter((p) => compareProducts.includes(p.id))
                      .map((p) => (
                        <td key={p.id} style={{ padding: '0.75rem', textAlign: 'center', fontSize: '0.9rem' }}>
                          {p.category}
                        </td>
                      ))}
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Material</td>
                    {currentProducts
                      .filter((p) => compareProducts.includes(p.id))
                      .map((p) => (
                        <td key={p.id} style={{ padding: '0.75rem', textAlign: 'center', fontSize: '0.9rem' }}>
                          {Object.entries(p.specs)
                            .map(([k, v]) => `${k}: ${v}`)
                            .slice(0, 1)
                            .join(', ')}
                        </td>
                      ))}
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Key Features</td>
                    {currentProducts
                      .filter((p) => compareProducts.includes(p.id))
                      .map((p) => (
                        <td key={p.id} style={{ padding: '0.75rem', textAlign: 'center', fontSize: '0.85rem' }}>
                          {p.details.slice(0, 2).join(', ')}
                        </td>
                      ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setCompareProducts([])} style={{ background: '#6c757d', border: 'none' }}>
            Clear Selection
          </Button>
          <Button onClick={() => setShowCompareModal(false)} style={{ background: '#0056b3', border: 'none' }}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Quick Inquiry Modal */}
      <Modal show={showInquireModal} onHide={() => setShowInquireModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Quick Inquiry</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {inquireProductId && (
            <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f0f7ff', borderRadius: '6px' }}>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>Product:</p>
              <p style={{ margin: '0.25rem 0 0 0', fontWeight: 600, color: '#0056b3' }}>
                {currentProducts.find((p) => p.id === inquireProductId)?.title}
              </p>
            </div>
          )}
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Your Name *</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email Address *</Form.Label>
              <Form.Control type="email" placeholder="your@email.com" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number *</Form.Label>
              <Form.Control type="tel" placeholder="+91 XXXXX XXXXX" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Quantity Required</Form.Label>
              <Form.Control type="number" placeholder="Enter quantity" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Additional Details</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Tell us more about your requirements..."
              />
            </Form.Group>

            <div
              style={{
                padding: '0.75rem',
                background: '#f0f7ff',
                borderRadius: '6px',
                fontSize: '0.85rem',
                color: '#0056b3',
              }}
            >
              ✓ We'll get back to you within 24 hours
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShowInquireModal(false)} style={{ background: '#6c757d', border: 'none' }}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setShowInquireModal(false);
              alert('Thank you! Your inquiry has been sent. We will contact you shortly.');
            }}
            style={{ background: '#ff9800', border: 'none' }}
          >
            Send Inquiry
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ProductsPage;
