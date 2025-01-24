import CustomSubscriptionCard from "../custom/CustomSubscriptionCard";
import styles from "./styles.module.css";

const BitCoin = () => {
  return <i className="fa fa-btc" aria-hidden="true"></i>;
};

const SaaS = () => {
  return <i className="fa fa-sitemap" aria-hidden="true"></i>;
};

const B2B = () => {
  return <i className="fa fa-briefcase" aria-hidden="true"></i>;
};

const Game = () => {
  return <i className="fa fa-gamepad" aria-hidden="true"></i>;
};

const Software = () => {
  return <i className="fa fa-code" aria-hidden="true"></i>;
};

const Small = () => {
  return <i className="fa fa-compress" aria-hidden="true"></i>;
};

const StartUp = () => {
  return <i className="fa fa-space-shuttle" aria-hidden="true"></i>;
};

const Dollar = () => {
  return <i className="fa fa-usd" aria-hidden="true"></i>;
};

const DATA = [
  {
    name: "B2B Business Owners",
    icon: BitCoin(),
    description: "Streamline your operations and acquire high-quality leads.",
  },
  {
    name: "Large Businesses",
    icon: B2B(),
    description:
      "Achieve unmatched growth with predictive analysis and branding.",
  },
  {
    name: "Logistics Businesses",
    icon: Dollar(),
    description:
      "Optimize processes with tech development and marketing strategies.",
  },
  {
    name: "B2C Businesses",
    icon: SaaS(),
    description: "Boost sales with performance marketing and lead generation.",
  },
  {
    name: "SaaS Companies",
    icon: Game(),
    description: "Identify product-market fit and build a loyal customer base.",
  },
  {
    name: "Startups",
    icon: Game(),
    description:
      "Establish your brand and craft a winning strategy without breaking the bank",
  },
];

const MarketingSubscriptionCard = () => {
  return (
    <div
      className={`container-fluid custom-container-fluid ${styles.subscription_container}`}
    >
      <div className={`text-center ${styles.subscription_title} m-auto`}>
        Who We Serve
      </div>
      <div className="text-center text-white pt-4 pb-5">
        We cater to a diverse range of industries, helping businesses grow and
        scale effectively
      </div>
      <div className="row">
        {DATA.map((marketing, marketingIdx) => {
          return (
            <CustomSubscriptionCard
              name={marketing.name}
              icon={marketing.icon}
              description={marketing.description}
              key={`marketingIdx-${marketingIdx}`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default MarketingSubscriptionCard;
