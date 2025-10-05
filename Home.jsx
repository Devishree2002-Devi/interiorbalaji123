import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const faqData = [
  {
    q: "What are home interiors?",
    a: (
      <span>
        At HomeLane, we see home interiors as the heart of every living space. It's about creating rooms that resonate with your lifestyle and personality, blending comfort with functionality. While modular furniture is one of our specialties, our focus is on crafting spaces that feel inviting and practical, personalized to your needs and preferences.
      </span>
    ),
  },
  {
    q: "How can I make my home interior beautiful?",
    a: (
      <span>
        Making your home interiors beautiful is all about personal touches. Start by figuring out what style speaks to you, then focus on making each room both functional and cozy. Don't be afraid to play with colors, textures, and patterns to add depth and character. And remember, it's the little details that really bring a space to life.
      </span>
    ),
  },
  {
    q: "How can you design your home interior?",
    a: (
      <span>
        Beauty in home interiors is about finding the perfect balance between aesthetics and functionality. Start by defining your style and considering how you use each space. Our team will help you select furniture and design elements that enhance the beauty of your home, whether it's through modular pieces or other options. From there, it's all about adding personal touches and accents to create a space that feels uniquely yours.
      </span>
    ),
  },
  {
    q: "How do I choose an interior designer for my home?",
    a: (
      <span>
        Designing your home interiors with HomeLane is a collaborative journey tailored to your needs. We'll start by understanding your vision and lifestyle, then work with you to create personalized designs. While modular solutions are one of our specialties, we'll explore a range of options to find the perfect fit for your space and style. Our goal is to create a cohesive and functional environment that reflects your personality and meets your needs.
      </span>
    ),
  },
  {
    q: "What exactly does a home interior designer do?",
    a: (
      <span>
        Our HomeLane interior designers are here to help you create a space that feels uniquely yours. They'll work with you to bring your vision to life, whether it's through modular furniture or adding personal touches that make a house feel like home. And the best part? They'll handle all the hard stuff, so you can sit back, relax, and enjoy your beautifully designed space.
      </span>
    ),
  },
];

export default function Home() {
  const navigate = useNavigate();
  // State for Offer Slider
  const [offerIdx, setOfferIdx] = useState(0);
  // State for FAQ accordion
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  // --- Portfolio Slider (Homes for every budget) ---
  // Use unique images for portfolio and gallery
  const portfolioImages = [
  { src: "/GallaryImages/image11.jpeg", price: "Starting at 3.57L*", label: "2BHK" },
  { src: "/GallaryImages/image12.jpeg", price: "Starting at 4.23L*", label: "3BHK" },
  { src: "/GallaryImages/image13.jpeg", price: "Starting at 4.81L*", label: "4BHK" },
  { src: "/GallaryImages/image14.jpeg", price: "Starting at 5.10L*", label: "5BHK" },
  { src: "/GallaryImages/image15.jpeg", price: "Starting at 5.65L*", label: "Villa" },
  { src: "/GallaryImages/image16.jpeg", price: "Starting at 6.20L*", label: "Studio" },
  { src: "/GallaryImages/image17.jpeg", price: "Starting at 6.75L*", label: "Penthouse" },
  { src: "/GallaryImages/image18.jpeg", price: "Starting at 7.30L*", label: "Luxury" },
  { src: "/GallaryImages/image19.jpeg", price: "Starting at 8.00L*", label: "Premium" },
  { src: "/GallaryImages/image20.jpeg", price: "Starting at 8.50L*", label: "Elite" },
  ];
  const getPortfolioIsMobile = () => window.innerWidth <= 700;
  const [isPortfolioMobile, setIsPortfolioMobile] = useState(getPortfolioIsMobile());
  const [portfolioStartIdx, setPortfolioStartIdx] = useState(0);
  React.useEffect(() => {
    const handleResize = () => setIsPortfolioMobile(getPortfolioIsMobile());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const portfolioVisible = isPortfolioMobile
    ? portfolioImages // show all images in scroll container
    : portfolioImages.slice(portfolioStartIdx, portfolioStartIdx + 3);
  const portfolioCanPrev = !isPortfolioMobile && portfolioStartIdx > 0;
  const portfolioCanNext = !isPortfolioMobile && (portfolioStartIdx + 3 < portfolioImages.length);

  // --- Design Gallery Slider ---
  // Use next unique images for gallery, no repeats
  const galleryImages = [
    "/GallaryImages/image21.jpeg",
    "/GallaryImages/image22.jpeg",
    "/GallaryImages/image23.jpeg",
    "/GallaryImages/image24.jpeg",
    "/GallaryImages/image25.jpeg",
    "/GallaryImages/image26.jpeg",
    "/GallaryImages/image27.jpeg",
    "/GallaryImages/image28.jpeg",
    "/GallaryImages/image29.jpeg",
    "/GallaryImages/image30.jpeg",
    "/GallaryImages/image31.jpeg",
    "/GallaryImages/image32.jpeg",
    "/GallaryImages/image33.jpeg",
    "/GallaryImages/image34.jpeg",
    "/GallaryImages/image35.jpeg",
  ];
  const getGalleryVisibleCount = () => (window.innerWidth <= 700 ? 1 : 4);
  const [galleryStartIdx, setGalleryStartIdx] = useState(0);
  const [galleryVisibleCount, setGalleryVisibleCount] = useState(getGalleryVisibleCount());
  React.useEffect(() => {
    const handleResize = () => setGalleryVisibleCount(getGalleryVisibleCount());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const galleryCanPrev = galleryStartIdx > 0;
  const galleryCanNext = galleryStartIdx + galleryVisibleCount < galleryImages.length;
  const galleryVisible = galleryImages.slice(galleryStartIdx, galleryStartIdx + galleryVisibleCount);
  return (
    <div>
      <div className="home-hero">
        <div className="home-content">
          <div className="home-subtitle">100% Customized Interiors By Professionals</div>
          <h1 className="home-title">Hi, Welcome to the world of Interior</h1>
          <p className="home-desc" style={{ color: '#000000ff' }}>Hassle-free home interiors guaranteed with our best interior designers in Bangalore.</p>
          {/* <button className="home-btn">WATCH VIDEO</button> */}
        </div>
        <div className="home-image"></div>
      </div>

      {/* Why Choose Us Section - horizontally scrolling, left to right */}
      <section className="whychoose-section">
        <h2 className="whychoose-title">Why Choose Us</h2>
        <div className="whychoose-divider"></div>
        <div className="whychoose-scroll">
          <div className="whychoose-track">
            {/* Icon set, repeated for seamless infinite scroll */}
            {/* 1st set */}
            <div className="whychoose-item">
              <img  src="https://img.icons8.com/ios-filled/100/ff4d4f/like--v1.png" alt="Homes Delivered" />
              <div className="whychoose-label">55000+<br/>Homes Delivered</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/shop.png" alt="74 Studios" />
              <div className="whychoose-label">74 Studios</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/city-buildings.png" alt="40 Cities" />
              <div className="whychoose-label">40 Cities</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/planner.png" alt="Delivery" />
              <div className="whychoose-label">Delivery in 45 days*</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/visible.png" alt="No Hidden Costs" />
              <div className="whychoose-label">No Hidden Costs</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/prize.png" alt="Warranty" />
              <div className="whychoose-label">Flat 10 Year Warranty</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/calculator.png" alt="Easy EMIs" />
              <div className="whychoose-label">Easy EMIs</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/worker-male.png" alt="In-House Designers" />
              <div className="whychoose-label">600+<br/>In-House Designers</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/sofa.png" alt="Furniture" />
              <div className="whychoose-label">Premium Furniture</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/checked-checkbox.png" alt="Quality Check" />
              <div className="whychoose-label">Quality Checked</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/contract.png" alt="Custom Contracts" />
              <div className="whychoose-label">Custom Contracts</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/clock--v1.png" alt="On Time" />
              <div className="whychoose-label">On Time Delivery</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/handshake.png" alt="Trusted" />
              <div className="whychoose-label">Trusted by 1000s</div>
            </div>
            {/* 2nd set (repeat for seamless scroll) */}
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/like--v1.png" alt="Homes Delivered" />
              <div className="whychoose-label">55000+<br/>Homes Delivered</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/shop.png" alt="74 Studios" />
              <div className="whychoose-label">74 Studios</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/city-buildings.png" alt="40 Cities" />
              <div className="whychoose-label">40 Cities</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/planner.png" alt="Delivery" />
              <div className="whychoose-label">Delivery in 45 days*</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/visible.png" alt="No Hidden Costs" />
              <div className="whychoose-label">No Hidden Costs</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/prize.png" alt="Warranty" />
              <div className="whychoose-label">Flat 10 Year Warranty</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/calculator.png" alt="Easy EMIs" />
              <div className="whychoose-label">Easy EMIs</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/worker-male.png" alt="In-House Designers" />
              <div className="whychoose-label">600+<br/>In-House Designers</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/sofa.png" alt="Furniture" />
              <div className="whychoose-label">Premium Furniture</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/checked-checkbox.png" alt="Quality Check" />
              <div className="whychoose-label">Quality Checked</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/contract.png" alt="Custom Contracts" />
              <div className="whychoose-label">Custom Contracts</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/ff4d4f/clock--v1.png" alt="On Time" />
              <div className="whychoose-label">On Time Delivery</div>
            </div>
            <div className="whychoose-item">
              <img src="https://img.icons8.com/ios-filled/100/3867d6/handshake.png" alt="Trusted" />
              <div className="whychoose-label">Trusted by 1000s</div>
            </div>
          </div>
        </div>
          <div className="portfolio-slider-section">
            <div className="portfolio-header-row">
              <h2 className="portfolio-title">Homes for every budget</h2>
              <button className="portfolio-quote-btn" onClick={() => navigate('/contact')}>GET FREE QUOTE</button>
            </div>
            <div className="portfolio-desc">Our interior designers work with you keeping in mind your requirements and budget</div>
            {/* Portfolio slider logic */}
            <div
              className={isPortfolioMobile ? "portfolio-slider portfolio-slider-mobile" : "portfolio-slider"}
              style={isPortfolioMobile ? {overflowX: 'auto', WebkitOverflowScrolling: 'touch', display: 'flex', gap: 0, padding: 0, margin: 0} : {}}
            >
              {/* No arrows on mobile, only swipe/scroll */}
              {!isPortfolioMobile && portfolioCanPrev && (
                <button
                  className="portfolio-arrow-btn portfolio-arrow-left portfolio-arrow-filled"
                  onClick={() => setPortfolioStartIdx(portfolioStartIdx - 1)}
                  aria-label="Previous"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#FFBF00"/><polyline points="15 18 9 12 15 6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              )}
              {portfolioVisible.map((img) => (
                <div className="portfolio-card" key={img.src} style={isPortfolioMobile ? {minWidth: '100vw', maxWidth: '100vw', margin: 0, flex: '0 0 auto'} : {}}>
                  <img src={img.src} alt={img.label} style={isPortfolioMobile ? {width: '100vw', height: '48vw', objectFit: 'cover', borderRadius: 12} : {}} />
                  <div className="portfolio-price-tag">{img.price}</div>
                  <div className="portfolio-card-footer">{img.label}</div>
                </div>
              ))}
              {!isPortfolioMobile && portfolioCanNext && (
                <button
                  className="portfolio-arrow-btn portfolio-arrow-right portfolio-arrow-filled"
                  onClick={() => setPortfolioStartIdx(portfolioStartIdx + 1)}
                  aria-label="Next"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#FFBF00"/><polyline points="9 6 15 12 9 18" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              )}
            </div>
            <div className="portfolio-note">*The prices include only modular interiors for new homes.</div>
          </div>
      </section>

      {/* End-to-end Interior Solutions Section */}
      <section className="solutions-section">
        <h2 className="solutions-title">End-to-end interior solutions</h2>
        <div className="solutions-grid">
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/ff4d4f/kitchen-room.png" alt="Modular Kitchen" />
            <div className="solution-label">Modular Kitchen</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/3867d6/wardrobe.png" alt="Storage and wardrobe" />
            <div className="solution-label">Storage and wardrobe</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/ff4d4f/dishwasher.png" alt="Crockery Units" />
            <div className="solution-label">Crockery Units</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/3867d6/armchair.png" alt="Space Saving Furniture" />
            <div className="solution-label">Space Saving Furniture</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/ff4d4f/tv.png" alt="TV Units" />
            <div className="solution-label">TV Units</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/3867d6/desk.png" alt="Study Tables" />
            <div className="solution-label">Study Tables</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/ff4d4f/ceiling-light.png" alt="False Ceiling" />
            <div className="solution-label">False Ceiling</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/3867d6/light-on.png" alt="Lights" />
            <div className="solution-label">Lights</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/ff4d4f/wall.png" alt="Wallpaper" />
            <div className="solution-label">Wallpaper</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/3867d6/paint-roller.png" alt="Wall Paint" />
            <div className="solution-label">Wall Paint</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/ff4d4f/bath.png" alt="Bathroom" />
            <div className="solution-label">Bathroom</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/3867d6/temple.png" alt="Pooja Unit" />
            <div className="solution-label">Pooja Unit</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/ff4d4f/door.png" alt="Foyer Designs" />
            <div className="solution-label">Foyer Designs</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/3867d6/sofa.png" alt="Movable furniture" />
            <div className="solution-label">Movable furniture</div>
          </div>
          <div className="solution-item">
            <img src="https://img.icons8.com/ios-filled/100/ff4d4f/bunk-bed.png" alt="Kids Bedroom" />
            <div className="solution-label">Kids Bedroom</div>
          </div>
        </div>
        {/* <button className="solutions-btn">Get Free Estimate</button> */}
      </section>

  {/* Design Gallery Section */}
  <section className="gallery-section" id="design-gallery">
        <h2 className="gallery-title">Design Gallery</h2>
        <div className="gallery-desc">Look no further than HomeLane for end-to-end interior design services</div>
        <div className="gallery-slider-row">
          {galleryCanPrev && (
            <button
              className="portfolio-arrow-btn portfolio-arrow-left portfolio-arrow-filled"
              onClick={() => setGalleryStartIdx(galleryStartIdx - 1)}
              aria-label="Previous"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#FFBF00"/><polyline points="15 18 9 12 15 6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          )}
          <div className="gallery-slider">
            {galleryVisible.map((src, i) => (
              <div className="gallery-card" key={src}>
                <img src={src} alt={`Gallery ${galleryStartIdx + i + 1}`} />
              </div>
            ))}
          </div>
          {galleryCanNext && (
            <button
              className="portfolio-arrow-btn portfolio-arrow-right portfolio-arrow-filled"
              onClick={() => setGalleryStartIdx(galleryStartIdx + 1)}
              aria-label="Next"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#FFBF00"/><polyline points="9 6 15 12 9 18" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          )}
        </div>
  <button className="gallery-btn" onClick={() => navigate('/contact')}>Get Free Estimate</button>
      </section>

  {/* What We Offer Section */}
  <section className="offer-section" id="what-we-offer">
        <div className="offer-header-row">
          <h2 className="offer-title">What we offer</h2>
          {/* <button className="offer-quote-btn">GET FREE QUOTE</button> */}
        </div>
        {(() => {
          const offerCards = [
            {
              icon: "https://img.icons8.com/fluency/48/maintenance.png",
              title: "Our services",
              content: [
                "Modular kitchens",
                "Modular wardrobes",
                "Lighting",
                "Flooring",
                "Electrical work",
                "Civil work",
                "False ceiling",
                "Wall design & painting",
              ],
            },
            {
              icon: "https://img.icons8.com/fluency/48/cheap-2.png",
              title: "Price benefits",
              content: [
                "Flexible payment options - EMI solutions and payment schemes from leading financial partners.",
                "No hidden costs - Transparent costing without last-minute additions.",
              ],
            },
            {
              icon: "https://img.icons8.com/fluency/48/guarantee.png",
              title: "Warranty",
              content: [
                "Flat 10-year warranty\u00b9 - Stay worry-free with our warranty policy on modular products.",
                "Up to 1-year on-site service warranty\u00b9 - Warranty on on-site services such as painting, electrical, plumbing and more.",
              ],
            },
            {
              icon: "https://img.icons8.com/fluency/48/idea.png",
              title: "Technology & science",
              content: [
                "AquaBloc\u00ae Technology - Hermetically sealed edges that ensure no moisture enters the panels of your modular cabinets.",
                "AntiBubble\u00ae Technology - Super seamless panels without air bubbles for your modular cabinets.",
                "DuraBuild\u2122 Technology - Robust structure for modular cabinets, making them strong and long-lasting.",
                "Design Science - Modular kitchens with improved accessibility that makes daily tasks more efficient and reduces stress on the body.",
              ],
            },
          ];
          const visibleCount = 3;
          const canPrev = offerIdx > 0;
          const canNext = offerIdx + visibleCount < offerCards.length;
          const visible = offerCards.slice(offerIdx, offerIdx + visibleCount);
          return (
            <div className="offer-slider-row">
              {canPrev && (
                <button
                  className="portfolio-arrow-btn portfolio-arrow-left portfolio-arrow-filled"
                  onClick={() => setOfferIdx(offerIdx - 1)}
                  aria-label="Previous"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#FFBF00"/><polyline points="15 18 9 12 15 6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              )}
              <div className="offer-slider">
                {visible.map((card) => (
                  <div className="offer-card offer-card-modern" key={card.title}>
                    <div className="offer-card-icon"><img src={card.icon} alt={card.title} /></div>
                    <div className="offer-card-title">{card.title}</div>
                    <ul className="offer-list">
                      {card.content.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {canNext && (
                <button
                  className="portfolio-arrow-btn portfolio-arrow-right portfolio-arrow-filled"
                  onClick={() => setOfferIdx(offerIdx + 1)}
                  aria-label="Next"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#FFBF00"/><polyline points="9 6 15 12 9 18" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              )}
            </div>
          );
        })()}
      </section>

  {/* How It Works Section */}
  <section className="howitworks-section" id="how-it-works">
        <h2 className="howitworks-title">How it works</h2>
        <div className="howitworks-steps-row">
          <div className="howitworks-step">
            <div className="howitworks-step-icon"><img src="https://img.icons8.com/fluency/64/meeting.png" alt="Meet a designer" /></div>
            <div className="howitworks-step-label"><b>Meet a designer</b></div>
          </div>
          <div className="howitworks-step">
            <div className="howitworks-step-icon"><img src="https://img.icons8.com/fluency/64/sofa.png" alt="Book Livspace" /></div>
            <div className="howitworks-step-label"><b>(5% payment<sup>4</sup>)</b> Book Livspace</div>
          </div>
          <div className="howitworks-step">
            <div className="howitworks-step-icon"><img src="https://img.icons8.com/fluency/64/send-letter.png" alt="Execution begins" /></div>
            <div className="howitworks-step-label"><b>(60% payment)</b> Execution begins</div>
          </div>
          <div className="howitworks-step">
            <div className="howitworks-step-icon"><img src="https://img.icons8.com/fluency/64/maintenance.png" alt="Final installations" /></div>
            <div className="howitworks-step-label"><b>(100% payment)</b> Final installations</div>
          </div>
          <div className="howitworks-step">
            <div className="howitworks-step-icon"><img src="https://img.icons8.com/fluency/64/delivery.png" alt="Move in and enjoy!" /></div>
            <div className="howitworks-step-label">Move in and enjoy!</div>
          </div>
        </div>
  <button className="howitworks-btn" onClick={() => navigate('/contact')}>BOOK A CONSULTATION</button>
      </section>

      {/* FAQ Section as per image */}
      <section className="faq-section">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqData.map((item, idx) => (
            <div className="faq-item" key={idx}>
              <button
                className="faq-question-row"
                aria-expanded={openFaqIdx === idx}
                onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
              >
                <span className="faq-question">{item.q}</span>
                <span className={`faq-arrow${openFaqIdx === idx ? " open" : ""}`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <polyline points="6,10 12,16 18,10" fill="none" stroke="#222" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
              <div className={`faq-answer${openFaqIdx === idx ? " show" : ""}`}>
                {item.a}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
