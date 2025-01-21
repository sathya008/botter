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
    name: "Crypto Marketing",
    icon: BitCoin(),
    description:
      "Effectively promote your cryptocurrency, ICO, or blockchain offering within a complex and fast-evolving digital landscape through targeted cryptocurrency promotion.",
  },
  {
    name: "B2B Marketing",
    icon: B2B(),
    description:
      "Capture the attention of key decision-makers and increase your brand’s visibility in the business-to-business space with our specialist expertise.",
  },
  {
    name: "Fintech Marketing",
    icon: Dollar(),
    description:
      "Gain a competitive edge in the financial tech sector using our strategic marketing strategies. Drive awareness, foster trust, and trigger long-term growth.",
  },
  {
    name: "SaaS Marketing",
    icon: SaaS(),
    description:
      "Grow your SaaS business with a focused strategy that boosts engagement and increases customer acquisition.",
  },
  {
    name: "Gaming Marketing",
    icon: Game(),
    description:
      "Engage the gaming community and promote your product with an effective campaign designed to drive user engagement.",
  },
  {
    name: "Esports Marketing",
    icon: Game(),
    description:
      "Increase your reach in the competitive Esports world with a carefully planned strategy that raises brand awareness.",
  },
  {
    name: "Mobile Marketing",
    icon: Game(),
    description:
      "Reach your target audience and promote your mobile app with a marketing roadmap that drives downloads.",
  },
  {
    name: "iGaming Marketing",
    icon: Game(),
    description:
      "Unlock the potential of your iGaming brand with sophisticated marketing techniques that engage users and drive results.",
  },
  {
    name: "Software Marketing",
    icon: Software(),
    description:
      "Discover how NinjaPromo can take your software company from obscurity to global reach.",
  },
  {
    name: "Small Business",
    icon: Small(),
    description:
      "Start growing your small business with targeted digital campaigns that build relationships and drive conversions.",
  },
  {
    name: "Ecommerce",
    icon: Dollar(),
    description:
      "Empower and enable your eCommerce venture to achieve bigger and better things with NinjaPromo – your partner in everything digital and marketing.",
  },
  {
    name: "Startup Marketing",
    icon: StartUp(),
    description:
      "Get your start-up off the ground with a comprehensive digital marketing strategy designed to bring success from day one.",
  },
];

const MarketingSubscriptionCard = () => {
  return (
    <div
      className={`container-fluid custom-container-fluid ${styles.subscription_container}`}
    >
      <div className={`text-center ${styles.subscription_title} m-auto`}>
        Get a full marketing department by subscription in your industry
      </div>
      <div className="text-center text-white pt-4 pb-5">
        All marketing services in one package with successfull experience in
        your niche
      </div>
      <div className="row">
        {DATA.map((marketing, marketingIdx) => {
          return (
            <div
              className="col-lg-3 col-md-4 col-12 py-4"
              key={`marketing-${marketingIdx}`}
            >
              <div
                className={`h-100 p-4 border border-1 rounded-3 ${styles.subscription_wrapper}`}
              >
                <div className={`${styles.subscription_icon}`}>
                  {marketing.icon}
                </div>
                <div className={`${styles.subscription_label} py-2`}>
                  <span
                    className={`border border-1 rounded-3 py-1 px-3 ${styles.subscription_label_content}`}
                  >
                    Department
                  </span>
                </div>
                <div className={`${styles.subscription_name}`}>
                  {marketing.name}
                </div>
                <div className={`${styles.subscription_description} pt-3`}>
                  {marketing.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MarketingSubscriptionCard;
