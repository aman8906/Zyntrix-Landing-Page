import React from "react";
//import "../styles/bitcoin.css";

const Bitcoin = () => {
  return (
    <section className="bitcoin-page">
      <div className="container">

        <h1>Bitcoin Friendly</h1>
        <p className="subtitle">
          We believe in sound money. If you do too, we should talk.
        </p>

        <h2>Sound Money</h2>
        <p>
          Bitcoin represents more than a payment method. It's a commitment to
          sound money, long-term thinking, and aligned incentives.
        </p>

        <p>
          We share that conviction. That's why we accept and prefer Bitcoin for
          all our services, and actively seek out clients who operate on a
          Bitcoin standard.
        </p>

        <p>
          Working with a technology partner who understands Bitcoin means no
          awkward conversations about your payment preferences.
        </p>

        <div className="bitcoin-values">
          <div>
            <h3>₿ We Accept Bitcoin</h3>
            <p>Bitcoin is our preferred payment method.</p>
          </div>

          <div>
            <h3>₿ We Offer a Discount</h3>
            <p>Pay in Bitcoin and receive 5% off any engagement.</p>
          </div>

          <div>
            <h3>₿ We Think Long-Term</h3>
            <p>We build technology designed to last.</p>
          </div>

          <div>
            <h3>₿ We Value Sovereignty</h3>
            <p>Technology that gives you control, not dependency.</p>
          </div>
        </div>

        <h2>Services</h2>

        <ul className="bitcoin-services">
          <li><strong>Bitcoin Integration:</strong> Lightning, on-chain payments, wallets</li>
          <li><strong>Bitcoin-Adjacent Products:</strong> Mining, exchanges, custody</li>
          <li><strong>General Development:</strong> Web, mobile, cloud systems</li>
        </ul>

        <h2>Who This Is For</h2>

        <ul>
          <li>Bitcoin Businesses</li>
          <li>Bitcoin Standard Businesses</li>
          <li>Bitcoin-Aligned Founders</li>
        </ul>

        <div className="bitcoin-cta">
          <a href="/contact" className="btn-primary">Start a Conversation</a>
          <a
            href="https://bitcoin.org/bitcoin.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            Read the Whitepaper
          </a>
        </div>

      </div>
    </section>
  );
};

export default Bitcoin;
