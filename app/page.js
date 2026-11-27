"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Heart,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";

const categories = [
  {
    name: "Clothing",
    note: "Considered pieces, made to last",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=960&q=85",
    href: "#new-arrivals",
  },
  {
    name: "Bags",
    note: "The finishing touch",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=960&q=85",
    href: "#bestsellers",
  },
  {
    name: "Accessories",
    note: "Little details, lasting impact",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=960&q=85",
    href: "#bestsellers",
  },
  {
    name: "Jewelry",
    note: "A little something precious",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=960&q=85",
    href: "#bestsellers",
  },
];

const products = [
  {
    id: "sienna-coat",
    name: "The Sienna Coat",
    category: "Recycled wool blend",
    price: 385,
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
    badge: "Bestseller",
  },
  {
    id: "mini-bag",
    name: "Luna Mini Bag",
    category: "Italian pebbled leather",
    price: 245,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
    badge: "",
  },
  {
    id: "silk-shirt",
    name: "The Everyday Silk Shirt",
    category: "100% mulberry silk",
    price: 195,
    image:
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85",
    badge: "Almost gone",
  },
  {
    id: "gold-hoops",
    name: "Sol Gold Hoops",
    category: "18k recycled gold vermeil",
    price: 88,
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
    badge: "",
  },
];

const arrivals = [
  {
    name: "A softer kind of structure.",
    label: "The Atelier Edit",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Made for the in-between.",
    label: "New season, quietly",
    image:
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=85",
  },
];

function SectionHeading({ eyebrow, title, action, href }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {action && (
        <a className="text-link" href={href}>
          {action} <ArrowRight size={15} strokeWidth={1.5} />
        </a>
      )}
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <a className="product-image-link" href="#newsletter" aria-label={`Discover ${product.name}`}>
          <Image
            src={product.image}
            alt={product.name}
            width={900}
            height={1150}
            unoptimized
            className="product-image"
          />
        </a>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`save-button${saved ? " is-saved" : ""}`}
          type="button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
        >
          <Heart size={17} strokeWidth={1.5} fill={saved ? "currentColor" : "none"} />
        </button>
        <button className="quick-add" type="button" onClick={() => onAdd(product)}>
          <Plus size={15} strokeWidth={1.5} /> Add to bag
        </button>
      </div>
      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.category}</p>
        </div>
        <span>${product.price}</span>
      </div>
    </article>
  );
}

export default function Home() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const checkoutMessage = `${cart
    .map((item) => `${item.name} × ${item.quantity} — $${item.price * item.quantity}`)
    .join("\n")}\n\nSubtotal: $${cartTotal}\nPlease contact me to complete my order.`;
  const checkoutHref = `mailto:hello@elora.com?subject=${encodeURIComponent(
    "Élora order request",
  )}&body=${encodeURIComponent(checkoutMessage)}`;

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function updateQuantity(id, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function handleSubscribe(event) {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      <div className="announcement">
        Complimentary shipping on all orders over $150 <span>—</span> A little something, on us.
      </div>

      <header className="site-header">
        <button
          className="icon-button mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <a className="wordmark" href="#" aria-label="Élora home">
          ÉLORA<span className="wordmark-period">.</span>
        </a>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#categories" onClick={closeMenu}>Shop</a>
          <a href="#bestsellers" onClick={closeMenu}>Best sellers</a>
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#journal" onClick={closeMenu}>Journal</a>
        </nav>
        <div className="header-actions">
          <button
            className="cart-button"
            type="button"
            onClick={() => setCartOpen(!cartOpen)}
            aria-label={`Shopping bag, ${cartCount} items`}
            aria-expanded={cartOpen}
          >
            <ShoppingBag size={19} strokeWidth={1.5} />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <Image
          className="hero-image"
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=2400&q=90"
          alt="A woman in a flowing neutral-toned look in the afternoon light"
          width={2400}
          height={1500}
          priority
          unoptimized
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="hero-kicker">The art of getting dressed</p>
          <h1 id="hero-title">Elegance in<br />Every Detail</h1>
          <p className="hero-subtitle">
            Pieces that feel like you, only a little more so.
          </p>
          <a className="button button-light" href="#categories">
            Shop the collection <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </div>
        <a className="hero-scroll" href="#categories">
          <span>Scroll to discover</span>
          <ArrowDown size={15} strokeWidth={1.5} />
        </a>
        <span className="hero-index">01 — 04</span>
      </section>

      <section className="category-section page-gutter" id="categories">
        <SectionHeading
          eyebrow="Find your forever pieces"
          title="A wardrobe, well considered."
          action="Explore all"
          href="#bestsellers"
        />
        <div className="category-grid">
          {categories.map((category, index) => (
            <a className="category-card" href={category.href} key={category.name}>
              <div className="category-image-wrap">
                <Image
                  src={category.image}
                  alt={`${category.name} collection`}
                  width={960}
                  height={1200}
                  unoptimized
                  className="category-image"
                />
                <span className="category-number">0{index + 1}</span>
                <span className="category-arrow"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
              </div>
              <div className="category-meta">
                <h3>{category.name}</h3>
                <p>{category.note}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bestsellers-section page-gutter" id="bestsellers">
        <SectionHeading
          eyebrow="Loved, and lived in"
          title="The pieces you come back to."
          action="Shop best sellers"
          href="#newsletter"
        />
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </div>
      </section>

      <section className="arrivals-section page-gutter" id="new-arrivals">
        <SectionHeading
          eyebrow="A new season begins"
          title="New things, familiar feeling."
          action="Discover new arrivals"
          href="#newsletter"
        />
        <div className="arrival-grid">
          {arrivals.map((arrival, index) => (
            <a className="arrival-card" href="#bestsellers" key={arrival.label}>
              <Image
                src={arrival.image}
                alt={arrival.name}
                width={1200}
                height={900}
                unoptimized
                className="arrival-image"
              />
              <div className="arrival-overlay" />
              <div className="arrival-copy">
                <p>{arrival.label}</p>
                <h3>{arrival.name}</h3>
                <span>Explore the edit <ArrowRight size={15} strokeWidth={1.5} /></span>
              </div>
              <span className="arrival-index">0{index + 1} / 02</span>
            </a>
          ))}
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="story-image-wrap">
          <Image
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85"
            alt="An effortless, timeless look from the Élora studio"
            width={1400}
            height={1600}
            unoptimized
            className="story-image"
          />
          <span className="story-image-caption">A little less, a lot more.</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow">A note from our founder</p>
          <h2>Getting dressed<br />should feel like<br /><em>coming home.</em></h2>
          <p className="story-description">
            We started Élora with a simple thought: what if your wardrobe was
            made of only the things you truly love? Thoughtful design, honest
            materials, and nothing you&apos;ll wear just once.
          </p>
          <a className="button button-outline" href="#journal">
            Get to know us <ArrowRight size={16} strokeWidth={1.5} />
          </a>
          <span className="founder-signature">With love, Élora</span>
        </div>
      </section>

      <section className="journal-note page-gutter" id="journal">
        <p className="eyebrow">A slower kind of style</p>
        <p className="journal-quote">
          “The best things in your wardrobe are the ones that make you feel
          <em> most like yourself.</em>”
        </p>
        <a className="text-link" href="#newsletter">
          A little more from our journal <ArrowRight size={15} strokeWidth={1.5} />
        </a>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-inner">
          <p className="eyebrow">Kind words, worn well</p>
          <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
          <blockquote>
            “I opened the box and immediately knew this was going to be a
            forever piece. The care, the fabric, the little details — it all
            feels so special.”
          </blockquote>
          <div className="reviewer">
            <span className="reviewer-avatar">C</span>
            <span>Clara M.</span>
            <span className="review-verified"><Check size={12} /> Verified customer</span>
          </div>
          <div className="testimonial-controls" aria-label="Customer story 1 of 3">
            <span className="control-line is-active" />
            <span className="control-line" />
            <span className="control-line" />
          </div>
        </div>
      </section>

      <section className="newsletter-section page-gutter" id="newsletter">
        <div className="newsletter-inner">
          <div>
            <p className="eyebrow">Letters from Élora</p>
            <h2>A little more lovely<br />in your inbox.</h2>
            <p className="newsletter-description">
              First looks, thoughtful notes, and 10% off your first order.
              Just the good things.
            </p>
          </div>
          {subscribed ? (
            <div className="subscribe-success" role="status">
              <span><Check size={17} /></span>
              <div>
                <strong>You&apos;re on the list.</strong>
                <p>Look out for a little note from us soon.</p>
              </div>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <label htmlFor="newsletter-email">Your email address</label>
              <div className="email-field">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <button type="submit" aria-label="Subscribe to the newsletter">
                  <ArrowRight size={19} strokeWidth={1.5} />
                </button>
              </div>
              <p>By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.</p>
            </form>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark footer-wordmark" href="#">ÉLORA<span className="wordmark-period">.</span></a>
            <p>Wear what feels like you.</p>
            <a className="instagram-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <Camera size={16} strokeWidth={1.5} /> Follow along
            </a>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#categories">Shop all</a>
            <a href="#bestsellers">Best sellers</a>
            <a href="#new-arrivals">New arrivals</a>
            <a href="#story">Our story</a>
          </div>
          <div className="footer-column">
            <h3>Here to help</h3>
            <a href="mailto:hello@elora.com">Contact us</a>
            <a href="mailto:hello@elora.com?subject=Shipping%20question">Shipping & returns</a>
            <a href="mailto:hello@elora.com?subject=Care%20question">Care guide</a>
            <a href="mailto:hello@elora.com?subject=FAQ">FAQs</a>
          </div>
          <div className="footer-column">
            <h3>The fine print</h3>
            <a href="mailto:hello@elora.com?subject=Privacy%20policy">Privacy policy</a>
            <a href="mailto:hello@elora.com?subject=Terms%20of%20service">Terms of service</a>
            <a href="mailto:hello@elora.com?subject=Accessibility">Accessibility</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Élora Studio. Made with intention.</span>
          <span>Thoughtfully made, wherever you are.</span>
          <a href="#" className="back-to-top">Back to top ↑</a>
        </div>
      </footer>

      {cartOpen && (
        <div className="cart-scrim" onClick={() => setCartOpen(false)}>
          <aside
            className="cart-drawer"
            aria-label="Shopping bag"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <div>
                <p className="eyebrow">Your selection</p>
                <h2>Your bag <span>({cartCount})</span></h2>
              </div>
              <button
                className="icon-button"
                type="button"
                aria-label="Close shopping bag"
                onClick={() => setCartOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={29} strokeWidth={1.2} />
                <h3>Your bag is taking a little breather.</h3>
                <p>Find something you&apos;ll reach for again and again.</p>
                <button className="button button-dark" type="button" onClick={() => setCartOpen(false)}>
                  Keep exploring <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <Image src={item.image} alt={item.name} width={120} height={150} unoptimized />
                      <div className="cart-item-details">
                        <div className="cart-item-title">
                          <div>
                            <h3>{item.name}</h3>
                            <p>{item.category}</p>
                          </div>
                          <span>${item.price}</span>
                        </div>
                        <div className="quantity-control">
                          <button
                            type="button"
                            aria-label={`Remove one ${item.name}`}
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus size={13} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Add one ${item.name}`}
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div><span>Subtotal</span><strong>${cartTotal}</strong></div>
                  <p>Shipping and taxes calculated at checkout.</p>
                  <a
                    className="button button-dark checkout-button"
                    href={checkoutHref}
                  >
                    Request checkout by email <ArrowRight size={16} />
                  </a>
                  <button className="continue-shopping" type="button" onClick={() => setCartOpen(false)}>
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
