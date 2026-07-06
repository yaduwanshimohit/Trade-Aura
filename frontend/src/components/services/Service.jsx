import React from "react";
import "./Service.css";

const servicesData = [
  {
    title: "Stock Cash",
    desc: "In Stock Cash service recommendations given are based upon pattern formation & Indicators…",
    img: "/images/stock-cash.jpg",
    link: "#",
  },
  {
    title: "Stock Future",
    desc: "In Stock Future the Traders who having Moderate Risk for them The Mid-Cap Companies is best suited….",
    img: "/images/stock-future.jpg",
    link: "#",
  },
  {
    title: "Stock Options",
    desc: "In Stock Option Clients who wish to grab every Bull & Bear run of the market and help client to sustain…",
    img: "/images/stock-options.jpg",
    link: "#",
  },
];

export default function Services() {
  return (
    <div>
    <section className="services">
      <div className="services-header">
        <div>
          <h5 className="tagline">TRADEAURA RESEARCH SERVICES</h5>
          <h2>How Can We Help</h2>
        </div>
        <p>
          This service allows you to trade based on our expert’s advice who are
          constantly monitoring each and every market movement. If you are an
          intraday trader you can opt for Intraday stock tips.
        </p>
        <button className="view-btn">View All →</button>
      </div>

      <div className="services-cards">
        {servicesData.map((service, i) => (
          <div className="card" key={i}>
            <img src={service.img} alt={service.title} />
            <div className="card-body">
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href={service.link} className="read-more">
                → Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>

        <section className="testimonial">
      <div className="testimonial-header">
        <span className="tagline">— SOME IDEAS —</span>
        <h2>We Love Our Work</h2>
      </div>

      <div className="testimonial-content">
        <span className="quote">“Always set a stop-loss level”</span>
        <p>
          While making intraday positions do not forget to set stop-loss to
          minimize heavy losses.
        </p>
      </div>
    </section>

    </div>
  );
}
