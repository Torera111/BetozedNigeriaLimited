import { categories, navigation, type ProductFilter } from '../data/content';
import { ButtonLink, Icon, Logo } from './Shared';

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
          <Icon name="whatsapp" />
        +234 808 615 0336 (WhatsApp)
      </a>
        <a href="mailto:betozedlimited@gmail.com">
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path
              d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
            />
          </svg>
          betozedlimited@gmail.com
        </a>


        <a className="footer-address footer-address-text" href="https://maps.app.goo.gl/Qyt7SjnhMfEDRqtq6" target="_blank" rel="noreferrer">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 384 512"
          fill="currentColor"
          style={{ flexShrink: 0 }}
        ><path d="M0 188.6C0 84.4 86 0 192 0S384 84.4 384 188.6c0 119.3-120.2 262.3-170.4 316.8-11.8 12.8-31.5 12.8-43.3 0-50.2-54.5-170.4-197.5-170.4-316.8zM192 256a64 64 0 1 0 0-128 64 64 0 1 0 0 128z"/></svg>
          
          <strong>Corporate Address:</strong> No 2A, Opeyemi Close, Oluwonla, Basorun, Ibadan, Oyo State, Nigeria.
        </a>

        <a className="footer-address footer-address-text" href="https://maps.app.goo.gl/9XJQv5JqJqJqJqJq" target="_blank" rel="noreferrer">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 384 512"
          fill="currentColor"
          style={{ flexShrink: 0 }}
        ><path d="M0 188.6C0 84.4 86 0 192 0S384 84.4 384 188.6c0 119.3-120.2 262.3-170.4 316.8-11.8 12.8-31.5 12.8-43.3 0-50.2-54.5-170.4-197.5-170.4-316.8zM192 256a64 64 0 1 0 0-128 64 64 0 1 0 0 128z"/></svg>
          
          <strong>Factory / Warehouse Address:</strong> No 4, Aribisala Street, Iyana Lodge Bus-stop, Oke-Ado, Ibadan, Oyo State, Nigeria.
        </a>


        <a className="footer-quotation" href="#enquiry">
          <Icon name="clipboard" />
          Request a quotation
        </a>
      </nav>
    </div><div className="footer-bottom"><p>© 2026 Betozed Nigeria Limited. All rights reserved.</p><p>Product specifications confirmed on enquiry.</p></div></div></footer>
  </>;
}
