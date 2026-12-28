import { categories, navigation, type ProductFilter } from '../data/content';
import { ButtonLink, Logo } from './Shared';

export default function Footer({ onFilter }: { onFilter: (filter: ProductFilter) => void }) {
  return <>
    <section className="closing-cta" aria-labelledby="closing-title"><div className="container closing-inner"><div><h2 id="closing-title">Ready for your next print run?</h2><p>Start with the right supplies. Let’s discuss the materials your business needs.</p></div><ButtonLink>Request a quotation</ButtonLink></div></section>
    <footer className="site-footer"><div className="container"><div className="footer-grid">
      <div className="footer-brand"><a className="brand-link" href="#home" aria-label="Betozed Nigeria Limited home"><Logo /></a><p className="footer-company">Betozed Nigeria Limited</p>
      <p className="company-registration">RC: 1476823</p><p>Printing materials, printing consumables and advertising materials for professional and business applications.</p></div>
      <nav className="footer-links" aria-label="Explore"><h3>Explore</h3>{navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</nav>
      <nav className="footer-links" aria-label="Our range"><h3>Our range</h3>{categories.map((category) => <a href="#products" key={category.title} onClick={() => onFilter(category.filter)}>{category.title}</a>)}<a href="#products" onClick={() => onFilter('Printing materials')}>Garment &amp; textile supplies</a></nav>
      <nav className="footer-links" aria-label="Contact Betozed">
        <h3>Contact us</h3>
      <a href="https://wa.me/2348086150336" target="_blank" rel="noreferrer">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          style={{ flexShrink: 0 }}
        >
          <circle cx="12" cy="12" r="11" fill="#25D366" />
          <path
            d="M8 6.8c-.5 0-1 .5-1 1.1 0 4.3 4.8 9.1 9.1 9.1.6 0 1.1-.5 1.1-1v-1.6l-2.8-1-1.1 1.1a9 9 0 0 1-3.8-3.8l1.1-1.1-1-2.8H8Z"
            fill="white"
          />
        </svg>
        +234 808 615 0336 (WhatsApp)
      </a>
        <a href="mailto:betozedlimited@gmail.com">
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            style={{ flexShrink: 0 }}
          >
            <path
              d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
              fill="currentColor"
            />
          </svg>
          betozedlimited@gmail.com
        </a>
        <a className="footer-address" href="https://www.google.com/maps/search/?api=1&query=No%204%2C%20Aribisala%20Street%2C%20Iyana%20Lodge%2C%20Ibadan%2C%20Behind SIMS Digital%20Nigeria" target="_blank" rel="noreferrer">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 384 512"
          fill="currentColor"
          style={{ flexShrink: 0 }}
        ><path d="M0 188.6C0 84.4 86 0 192 0S384 84.4 384 188.6c0 119.3-120.2 262.3-170.4 316.8-11.8 12.8-31.5 12.8-43.3 0-50.2-54.5-170.4-197.5-170.4-316.8zM192 256a64 64 0 1 0 0-128 64 64 0 1 0 0 128z"/></svg>
          <span className="footer-address-text">
          <strong>Address:</strong> No 4, Aribisala street, Iyana Lodge, Oke-ado, Ibadan, Nigeria.
        </span>
        </a>
        <a href='#enquiry'>Request a quotation</a>
      </nav>
    </div><div className="footer-bottom"><p>© 2026 Betozed Nigeria Limited. All rights reserved.</p><p>Product specifications confirmed on enquiry.</p></div></div></footer>
  </>;
}
