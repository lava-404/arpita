"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Divider from "@/components/Divider";
import Footer from "@/components/Footer";
import { Menu, X } from "lucide-react";
import { useRef} from "react";
/* ---------------------------------------------------------
   Animation variants
--------------------------------------------------------- */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const FadeSection = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.section
    className={className}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
  >
    {children}
  </motion.section>
);

/* ---------------------------------------------------------
   Content — swap the placeholder image URLs for real photos
--------------------------------------------------------- */
type GalleryImage = { src: string; alt: string };

const galleryOne: GalleryImage[] = [
  { src: "/brides/1.png", alt: "Bridal look 1" },
  { src: "/brides/2.png", alt: "Bridal look 2" },
  { src: "/brides/3.png", alt: "Bridal look 3" },
  { src: "/brides/4.png", alt: "Bridal look 4" },
];

const galleryTwo: GalleryImage[] = [
  { src: "/brides/5.png", alt: "Bridal look 5" },
  { src: "/brides/6.png", alt: "Bridal look 6" },
  { src: "/brides/7.png", alt: "Bridal look 7" },
  { src: "/brides/8.png", alt: "Bridal look 8" },
];
const mobileGallery = [...galleryOne, ...galleryTwo];

const heroImages = [
  "/brides/9.png",
  "/brides/10.png",
  "/brides/11.png",
  "/brides/12.png",
];
const flowers = [
  "/flowers/flower1.png",
  "/flowers/flower2.png",
  "/flowers/flower3.png",
  "/flowers/flower4.png",
  "/flowers/flower5.png",
];
const flowerStyles = [
  {
    backgroundImage: "url('/flowers/flower1.png')",
    backgroundPosition: "bottom right",
  },
  {
    backgroundImage: "url('/flowers/flower2.png')",
    backgroundPosition: "top right",
  },
  {
    backgroundImage: "url('/flowers/flower3.png')",
    backgroundPosition: "bottom left",
  },
  {
    backgroundImage: "url('/flowers/flower4.png')",
    backgroundPosition: "top right",
  },
  {
    backgroundImage: "url('/flowers/flower5.png')",
    backgroundPosition: "bottom left",
  },
];


type Package = { src: string; title: string; price: string; blurb: string };

const packages: Package[] = [
  {
    src: "/packages/classic.png",
    title: "The Classic Bride",
    price: "₹18,000",
    blurb: "HD airbrush base, soft eye definition, long-wear finish for the full ceremony.",
  },
  {
    src: "/packages/sign.png",
    title: "Signature Bridal",
    price: "₹28,000",
    blurb: "Full look design, draping assistance, and a touch-up kit for the whole day.",
  },
  {
    src: "/packages/des.png",
    title: "Destination Bride",
    price: "₹42,000",
    blurb: "Multi-day looks, on-site trials, and a dedicated artist travelling with you.",
  },
  {
    src: "/packages/rec.png",
    title: "Reception Glam",
    price: "₹15,000",
    blurb: "Bold, photo-ready glam for your second look, sangeet, or reception.",
  },
];

type Testimonial = { name: string; role: string; quote: string };

const testimonials: Testimonial[] = [
  {
    name: "Ananya R.",
    role: "Bride, Dec 2025",
    quote:
      "Arpita made me feel like the calmest bride in the room. My makeup lasted through tears, dancing, and thirteen hours of celebration.",
  },
  {
    name: "Priya M.",
    role: "Bride, Feb 2026",
    quote:
      "I gave her one reference photo and she understood exactly the vibe I wanted. Every photo since has been unreal.",
  },
  {
    name: "Kavya S.",
    role: "Bride, Nov 2025",
    quote:
      "Hygiene, patience, and genuinely gifted hands. My mother booked her for the reception the very next week.",
  },
  {
    name: "Riya D.",
    role: "Bride, Jan 2026",
    quote:
      "She kept me on schedule without ever rushing me. That balance is rare, and it showed in every picture.",
  },
];

/* ---------------------------------------------------------
   Infinite marquee — duplicates its items once and animates
   the track by -50%, so the loop is seamless. Pauses on
   hover via CSS (no re-render needed).
--------------------------------------------------------- */
function MarqueeRow<T>({
  items,
  direction = "left",
  duration = 24,
  renderItem,
  keyPrefix,
}: {
  items: T[];
  direction?: "left" | "right";
  duration?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  keyPrefix: string;
}) {
  const looped = [...items, ...items];
  return (
    <div className="marquee">
      <div
        className={`marqueeTrack ${direction === "right" ? "marqueeReverse" : ""}`}
        style={{ ["--marquee-duration" as any]: `${duration}s` }}
      >
        {looped.map((item, i) => (
          <div className="marqueeItem" key={`${keyPrefix}-${i}`}>
            {renderItem(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Lightbox — click any thumbnail or package card to open,
   close button top right, click backdrop or Escape to close.
--------------------------------------------------------- */
type LightboxData = { src: string; alt: string; title?: string; caption?: string } | null;

function Lightbox({ data, onClose }: { data: LightboxData; onClose: () => void }) {
  useEffect(() => {
    if (!data) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [data, onClose]);

  return (
    <AnimatePresence>
      {data && (
        <motion.div
          className="lightboxOverlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.button
            className="lightboxClose"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.2 }}
          >
            ✕
          </motion.button>

          <motion.figure
            className="lightboxFigure"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <img src={data.src} alt={data.alt} className="lightboxImage" />
            {(data.title || data.caption) && (
              <figcaption className="lightboxCaption">
                {data.title && <strong>{data.title}</strong>}
                {data.caption && <span>{data.caption}</span>}
              </figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------------------------------------------------
   Page
--------------------------------------------------------- */
export default function Home() {
  const [lightbox, setLightbox] = useState<LightboxData>(null);
  const [currentHero, setCurrentHero] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
  
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
  
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 3500);
  
    return () => clearInterval(interval);
  }, []);
  return (
    <main className="container">
      {/* Navbar */}
      <div className="navWrapper" ref={menuRef}>

  <motion.nav
    className="navbar"
    initial={{ opacity: 0, y: -16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >

    <h2 className="logo">Arpita</h2>

    <div className="navLinks">
      <a href="#home">Home</a>
      <a href="#packages">Packages</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </div>

    <button
      className="menuButton"
      onClick={() => setMenuOpen((prev) => !prev)}
      aria-label="Toggle menu"
    >
      {menuOpen ? (
       <X
       size={28}
       strokeWidth={1.8}
       color="#4f1f02"
     />
      ) : (
        <Menu
        size={28}
        strokeWidth={1.8}
        color="#4f1f02"
      />
      )}
    </button>

  </motion.nav>

  <AnimatePresence>
    {menuOpen && (
      <motion.div
        className="mobileMenu"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25 }}
      >
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#packages" onClick={() => setMenuOpen(false)}>Packages</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </motion.div>
    )}
  </AnimatePresence>

</div>

      {/* Hero — fades in on load rather than on scroll */}
      <motion.section
  className="hero"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
  id="home"
>
<div className="heroImageWrapper">
  <AnimatePresence mode="wait">
    <motion.img
      key={heroImages[currentHero]}
      src={heroImages[currentHero]}
      alt="Arpita Makeup Artist"
      className="heroImg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 1.2,
        ease: "easeInOut",
      }}
    />
  </AnimatePresence>
</div>

  <div className="heroText">

    <span className="heroTag">
      BRIDAL MAKEUP ARTIST
    </span>

    <h1>
      Timeless
      <br />
      Bridal Beauty
    </h1>

    <p className="heroLead">
      Crafted with elegance, care and premium artistry for your most memorable day.
    </p>

    <p>
      Creating refined bridal looks that enhance your natural beauty and remain flawless from the first photograph to the final farewell.
    </p>

    <button>
      Book Consultation
    </button>

  </div>
</motion.section>
<motion.div
        className="divider"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/floral.png"
          className="dividerImage"
          alt=""
          aria-hidden="true"
        />
      </motion.div>

      {/* Our Work */}
     

      <FadeSection>
        <section className="workSection"  id="brides">
        <div className="ethics">
  <span className="ethicsTag">WHY BRIDES TRUST ME</span>

  <h3>Beauty with Care & Commitment</h3>

  <p className="ethicsIntro">
    Every bride deserves a calm, luxurious experience from consultation
    to the final touch-up.
  </p>

  <div className="ethicsList">

    <div className="ethicsItem">
      <span>✦</span>
      <div>
        <h4>Premium Products</h4>
        <p>Luxury brands selected for comfort and long-lasting wear.</p>
      </div>
    </div>

    <div className="ethicsItem">
      <span>✦</span>
      <div>
        <h4>Hygiene First</h4>
        <p>Sanitized brushes and clean practices for every client.</p>
      </div>
    </div>

    <div className="ethicsItem">
      <span>✦</span>
      <div>
        <h4>Personalized Looks</h4>
        <p>Every bridal look is tailored to your features and vision.</p>
      </div>
    </div>

    <div className="ethicsItem">
      <span>✦</span>
      <div>
        <h4>On-Time Service</h4>
        <p>Relax and enjoy your day while everything runs smoothly.</p>
      </div>
    </div>

  </div>
</div>

          {/* Desktop Slider 1 */}
<div className="sliderCard desktopOnly">
  <MarqueeRow
    items={galleryOne}
    direction="left"
    duration={22}
    keyPrefix="g1"
    renderItem={(img) => (
      <button
        className="galleryThumb"
        onClick={() => setLightbox({ src: img.src, alt: img.alt })}
      >
        <img src={img.src} alt={img.alt} loading="lazy" />
      </button>
    )}
  />
</div>

{/* Desktop Slider 2 */}
<div className="sliderCard desktopOnly">
  <MarqueeRow
    items={galleryTwo}
    direction="right"
    duration={22}
    keyPrefix="g2"
    renderItem={(img) => (
      <button
        className="galleryThumb"
        onClick={() => setLightbox({ src: img.src, alt: img.alt })}
      >
        <img src={img.src} alt={img.alt} loading="lazy" />
      </button>
    )}
  />
</div>

{/* Mobile Slider */}
<div className="sliderCard mobileOnly">
  <MarqueeRow
    items={mobileGallery}
    direction="left"
    duration={35}
    keyPrefix="mobile"
    renderItem={(img) => (
      <button
        className="galleryThumb"
        onClick={() => setLightbox({ src: img.src, alt: img.alt })}
      >
        <img src={img.src} alt={img.alt} loading="lazy" />
      </button>
    )}
  />
</div>
        </section>
      </FadeSection>
      <motion.div  id="packages"
        className="divider"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/floral.png"
          className="dividerImage"
          alt=""
          aria-hidden="true"
        />
      </motion.div>

      {/* Packages */}
      <motion.div className="sectionHeading">

  <span className="sectionTag">
    BRIDAL SERVICES
  </span>

  <h2 className="sectionHeadingTitle">
    Packages & Pricing
  </h2>

  <p className="sectionHeadingText">
    Thoughtfully designed packages for every celebration,
    from intimate ceremonies to destination weddings.
  </p>

</motion.div>

      <FadeSection>
        <section className="packageSlider">
          
          <MarqueeRow
            items={packages}
            direction="left"
            duration={40}
            keyPrefix="pkg"
            renderItem={(pkg) => (
              <button
                className="packageCard"
                onClick={() =>
                  setLightbox({
                    src: pkg.src,
                    alt: pkg.title,
                    title: `${pkg.title} — ${pkg.price}`,
                    caption: pkg.blurb,
                  })
                }
                aria-label={`View ${pkg.title} package`}
              >
                <img src={pkg.src} alt={pkg.title} loading="lazy" />
                <div className="packageCardBody">
                  <h4>{pkg.title}</h4>
                  <span>{pkg.price}</span>
                  <p>{pkg.blurb}</p>
                </div>
              </button>
            )}
          />
        </section>
      </FadeSection>

      <motion.div
        className="divider"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/floral.png"
          className="dividerImage"
          alt=""
          aria-hidden="true"
        />
      </motion.div>

      {/* Testimonials */}
      <FadeSection className="sectionHeading">
  <span className="sectionTag">
    LOVE NOTES
  </span>

  <h2 className="sectionHeadingTitle">
    Kind Words From My Brides
  </h2>

  <p className="sectionHeadingText">
    Every smile, every tear and every memory deserves to be remembered beautifully.
  </p>
</FadeSection>

      <FadeSection>
        <section className="testimonialSlider"  id="testimonials">
        <MarqueeRow
  items={testimonials}
  direction="left"
  duration={45}
  keyPrefix="test"
  renderItem={(t, i) => (
    <div
      className="testimonialCard"
      style={flowerStyles[i % flowerStyles.length]}
    >
      <div className="quoteMark">“</div>

      <p>&ldquo;{t.quote}&rdquo;</p>

      <div className="testimonialAuthor">
        <strong>{t.name}</strong>
        <span>{t.role}</span>
      </div>
    </div>
  )}
/>
        </section>
      </FadeSection>

      <motion.div
        className="divider"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/floral.png"
          className="dividerImage"
          alt=""
          aria-hidden="true"
        />
      </motion.div>

      <FadeSection>
  <section className="about">

    <div className="aboutContent"  id="about">

      <span className="aboutTag">
        ABOUT ARPITA
      </span>

      <h2>
        Creating Beauty
        <br />
        That Feels Like You
      </h2>

      <p>
        Every bride has a story, and my passion is bringing that story to life
        through timeless, elegant makeup. I believe beauty isn't about changing
        who you are, but enhancing the confidence that's already there.
      </p>

      <p>
        With carefully selected products, personalized styling, and a calm
        approach, I create bridal looks that remain flawless from the first
        photograph to the final farewell.
      </p>

      <div className="aboutStats">

        <div>
          <strong>300+</strong>
          <span>Happy Brides</span>
        </div>

        <div>
          <strong>5+</strong>
          <span>Years Experience</span>
        </div>

        <div>
          <strong>100%</strong>
          <span>Premium Products</span>
        </div>

      </div>

    </div>

    <div className="aboutImage">

      <img
        src="/hero.png"
        alt="Arpita"
      />

    </div>

  </section>
</FadeSection>
<motion.div
        className="divider"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/floral.png"
          className="dividerImage"
          alt=""
          aria-hidden="true"
        />
      </motion.div>

      {/* CTA */}
      <FadeSection>
      <section className="cta">

<span className="ctaTag">
    BOOKINGS OPEN
</span>

<h2>
    Let's Create Your
    Dream Bridal Look
</h2>

<p>
    From your first consultation to your final touch-up,
    every detail is thoughtfully planned to make your wedding
    morning calm, luxurious and unforgettable.
</p>

<div className="ctaFeatures">

    <span>✦ Bridal Makeup</span>

    <span>✦ Reception Glam</span>

    <span>✦ Destination Weddings</span>

</div>

<button>
    Book Consultation
</button>

</section>
      </FadeSection>
      <motion.div
        className="divider"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/floral.png"
          className="dividerImage"
          alt=""
          aria-hidden="true"
        />
      </motion.div>

      <FadeSection>
        <Footer/>
      </FadeSection>

      <Lightbox data={lightbox} onClose={() => setLightbox(null)} />
    </main>
  );
}