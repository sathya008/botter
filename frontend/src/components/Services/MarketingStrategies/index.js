import CustomImage from "@/components/custom/Image";
import styles from "./styles.module.css";
import PrCard from "@/components/Pricing/PrPeople/PrCard";
import ClientTestimonial from "@/components/ClientTestimonial";
import FaQ from "../FAQ";
import Link from "next/link";

const WHAT_WE_OFFER = [
  {
    name: "Custom Marketing Strategy",
    content: "A complete roadmap designed for your business.",
  },
  {
    name: "Monthly, Quarterly, or Yearly Planners",
    content: "Clear, actionable plans your team can follow.",
  },
  {
    name: "Market Insights & Analytics",
    content: "Data-driven strategies to stay ahead of competitors.",
  },
  {
    name: "Guidance for Your Team",
    content: "Ensure every member knows exactly what to do and when.",
  },
];

const WHY_CHOOSE_US = [
  {
    name: "Proven Expertise",
    content: "We’ve crafted strategies for businesses across industries.",
  },
  {
    name: "Tailored Solutions",
    content: "Your strategy is as unique as your business.",
  },
  {
    name: "Ongoing Support",
    content:
      "From strategy to execution, we’re with you every step of the way.",
  },
];

const CLIENT_TESTIMONIAL = [
  {
    content:
      "The strategy they provided gave us a clear direction! Our in-house team executed it seamlessly, and we saw a 40% increase in leads within three months.",
    name: "Sanskar Founder, Step Tech",
  },
  {
    content:
      "We always had the manpower, but we were missing the plan. Their quarterly strategy made a huge difference in how we approached marketing. Highly recommend them!",
    name: "CEO, RSLPL.",
  },
  {
    content:
      "Their expertise is unmatched. The yearly planner was not only detailed but also realistic. Our team is now more productive and focused.",
    name: "Siva Co-Founder, VOW",
  },
];

const FAQ_DATA = [
  {
    question:
      "Do you only provide the strategy, or will you also execute it for us?",
    ans: "We focus on creating a customized strategy tailored to your business needs. Your team will handle execution, but we’re happy to provide guidance along the way!",
  },
  {
    question: "Can you help businesses from different industries?",
    ans: "Absolutely! Our strategies are crafted to meet the unique needs of businesses across industries, from manufacturing to IT and beyond.",
  },
  {
    question: "How long does it take to create a marketing strategy?",
    ans: "Depending on the complexity of your business and goals, it usually takes 1–2 weeks to deliver a comprehensive strategy.",
  },
  {
    question: "What happens if my team struggles with execution?",
    ans: "We offer ongoing support and guidance to help your team implement the strategy effectively. We can also provide additional training if needed.",
  },
  {
    question: "How do I know if this is the right service for me?",
    ans: "If you have a team but lack a clear, actionable plan, this is perfect for you. Schedule a consultation, and we’ll assess your needs!",
  },
];

const MarketingStrategies = () => {
  return (
    <div className="container">
      <div>
        <div className="py-5">
          <div className={`${styles.marketing_strategies_title} lh-sm`}>
            <div className="text-center fw-bolder fs-1 w-75 m-auto pb-1">
              <span className="pink_text">
                Unlock Your Team’s Full Potential with
              </span>
              <span className="text-white">
                &nbsp; Expert Marketing Strategies
              </span>
            </div>
            <div
              className={`text-white text-center fw-light fs-4 w-75 m-auto py-3 ${styles.marketing_strategies_sub_title}`}
            >
              Struggling to Strategize, Even with a Team?{" "}
            </div>
          </div>
        </div>
        <div className="d-flex g-5 align-items-center">
          <div className="text-white">
            <div className={styles.marketing_strategies_content_title}>
              <h1 className="fs-3 m-auto pb-2">
                Your team is talented, but without a clear roadmap, it’s hard to
                achieve your marketing goals. That’s where we come in!
              </h1>
            </div>
            <div
              className={`${styles.marketing_strategies_content_description} py-3`}
            >
              We provide comprehensive marketing strategies tailored to your
              business needs. Whether it’s a monthly, quarterly, or yearly plan,
              we’ll guide your team to execute campaigns with precision and
              purpose.
            </div>
          </div>
          <div className="ps-3">
            <div className={styles.image_container}>
              <CustomImage src={"/world.png"} />
            </div>
          </div>
        </div>
      </div>

      <div className="py-5">
        <div className={`${styles.marketing_strategies_title} lh-sm`}>
          <div className="text-center fw-bolder fs-1 w-75 m-auto pb-1">
            <span className="text-white">How It Works ? </span>
          </div>
        </div>
        <div
          className={`d-flex overflow-auto gap-3 py-5 justify-content-center`}
        >
          {WHAT_WE_OFFER.map((row, rowIdx) => {
            return (
              <PrCard
                key={`what-we-offer-${rowIdx}`}
                className={styles.what_we_offer_col}
                name={row.name}
                description={row.content}
              />
            );
          })}
        </div>
      </div>

      <div>
        <div className="py-5">
          <div className={`${styles.marketing_strategies_title} lh-sm`}>
            <div className="text-center fw-bolder fs-1 w-75 m-auto pb-1">
              <span className="pink_text">Who Is This For?</span>
            </div>
            <div
              className={`text-white text-center fw-light fs-4 w-75 m-auto py-3 ${styles.marketing_strategies_sub_title}`}
            >
              This is perfect for businesses with an in-house marketing team
              that{" "}
            </div>
          </div>
          <div className="row g-0 py-2">
            <div className="col-md-4 col-12">
              <div
                className={`text-white text-center  fs-4 ${styles.marketing_strategies_sub_title}`}
              >
                Struggles with planning or execution.
              </div>
            </div>
            <div className="col-md-4 col-12">
              <div
                className={`text-white text-center fs-4 ${styles.marketing_strategies_sub_title}`}
              >
                Needs a clear, actionable strategy to drive results.
              </div>
            </div>
            <div className="col-md-4 col-12">
              <div
                className={`text-white text-center fs-4 ${styles.marketing_strategies_sub_title}`}
              >
                Wants expert guidance to maximize their marketing efforts.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-5">
        <div className={`${styles.marketing_strategies_title} lh-sm`}>
          <div className="text-center fw-bolder fs-1 w-75 m-auto pb-1">
            <span className="text-white">Why Choose Us ?</span>
          </div>
        </div>
        <div
          className={`d-flex overflow-auto gap-3 py-5 justify-content-center`}
        >
          {WHY_CHOOSE_US.map((row, rowIdx) => {
            return (
              <PrCard
                key={`why-choose-us-${rowIdx}`}
                className={styles.why_choose_us_col}
                name={row.name}
                description={row.content}
              />
            );
          })}
        </div>
      </div>
      <ClientTestimonial data={CLIENT_TESTIMONIAL} />
      <FaQ />

      <div>
        <div className={`${styles.marketing_strategies_title} lh-sm`}>
          <div className="text-center fw-bolder fs-1 w-75 m-auto pb-1">
            <span className="text-white">
              {" "}
              Ready to Take Your Marketing to the Next Level?
            </span>
          </div>
        </div>
        <div className="text-center fs-1 tossing">
          <Link href={`/contact-us`}>
            <span className="pink_text ">Book Your Consultation Today.</span>
          </Link>
          <div className="fs-4 text-white">
            Let’s create a roadmap for success!
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingStrategies;
