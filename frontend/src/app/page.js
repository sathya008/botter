import Banner from "@/components/Banner";
import Clients from "@/components/Clients";
import LogoVideoComponent from "@/components/LogoVideoComponent";
import MarketingSubscriptionCard from "@/components/MarketingSubscriptionCard";
import OurExpertArticle from "@/components/OurExpertArticle";
import style from "../components/ClientTestimonial/styles.module.css";
import WhatWeOffer from "@/components/Services/WhatWeOffer";
import PrCard from "@/components/Pricing/PrPeople/PrCard";
import ClientTestimonial from "@/components/ClientTestimonial";
import HowItWorks from "@/components/Services/HowItWorks";
import CustomImage from "@/components/custom/Image";

// const fetchPosts = async () => {
//   const res = await fetch("https://restcountries.com/v3.1/all");
//   const data = await res.json();
//   return data;
// };

export async function generateMetadata({ params, searchParams }, parent) {
  const id = params.id;
  // const product = await fetchPosts();
  return {
    title: "Predictive Marketing & Business Growth Strategies | The Bot Agency",
    description:
      "The Bot Agency offers data-driven, predictive marketing strategies that guarantee business growth. With a proven track record of 200% ROAS for over 50 brands, we help B2B, B2C, SaaS, and startups achieve results",
    keywords: " Predictive Marketing Strategies",
  };
}

const WHAT_WE_OFFER = [
  {
    name: "Predictive Market Analysis",
    description:
      "Stay ahead of the curve with data-driven insights that guide your next big move.",
  },
  {
    name: "Marketing Subscription",
    description:
      "Ongoing support to manage your marketing efforts effortlessly",
  },
  {
    name: "Predictive Marketing Strategy",
    description: "Fool-proof strategies backed by data to guarantee results",
  },
  {
    name: "SEO",
    description:
      "Rank higher, attract more, and convert better with search engine optimization.",
  },
  {
    name: "Social Media Management",
    description:
      "Create viral content and engage your audience across platforms.",
  },
  {
    name: "Branding",
    description:
      "Compelling brand stories that resonate with your target audience.",
  },
  {
    name: "Web Development",
    description: "Stunning websites that drive traffic and convert leads",
  },
  {
    name: "Tech Developmentt",
    description:
      "Tailored solutions to automate your processes and save operational costs.",
  },
];

const WHY_CHOOSE_US = [
  {
    name: "Proven Track Record",
    content: "Over 50+ brands scaled with our expertise.",
    icon: (
      <CustomImage
        src={"/home/why-choose-us/Proven-Track-Record.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  {
    name: "Guaranteed Results",
    content: "200% ROAS achieved for our clients.",
    icon: (
      <CustomImage
        src={"/home/why-choose-us/Guaranteed-Results.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  {
    name: "Data-Driven Approach",
    content: "Predictive strategies that work from Day 1.",
    icon: (
      <CustomImage
        src={"/home/why-choose-us/Data-Driven-Approach.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  {
    name: "Customized Solutions",
    content: "Tailored strategies that align with your unique goals.",
    icon: (
      <CustomImage
        src={"/home/why-choose-us/Customized-Solutions.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
];

const CLIENT_TESTIMONIAL = [
  {
    content:
      "The Bot Agency’s strategies helped us achieve a 200% ROAS and transform our business!",
    name: "Groundscrew",
  },
  {
    content:
      "From zero to a thriving business, The Bot Agency crafted a strategy that actually worked.",
    name: "Surendra – Makin Exports",
  },
];

const HOW_IT_WORKS = [
  {
    name: "Market Analysis",
    content:
      "We start by understanding your industry, competitors, and audience.",
    icon: (
      <CustomImage
        src={"/home/how-it-works/Market-Analysis.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  {
    name: "Predictive Strategy",
    content:
      "Using data-driven insights, we create a fool-proof plan tailored to your needs.",
    icon: (
      <CustomImage
        src={"/home/how-it-works/Predictive-Strategy.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  {
    name: "Execution",
    content: "Our team ensures flawless execution and measurable results",
    icon: (
      <CustomImage
        src={"/home/how-it-works/Execution.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
];

const HomePage = async () => {
  return (
    <>
      <Banner />
      <div className="container">
        <div className={`${style.testimonial_wrapper}`}>
          <h1 className="pink_text pb-4">About Us</h1>
          <div className={`d-flex overflow-auto gap-5 hide-scroll`}>
            <div
              className={`${style.testimonial_content} d-flex`}
              style={{ flexDirection: "column" }}
            >
              <div
                className={`${style.testimonial_msg} fadeIn`}
                style={{ marginBottom: "auto" }}
              >
                At <span className="fw-bolder">The Bot</span>, we specialize in
                crafting fool-proof marketing strategies that deliver results
                from Day 1. Using a predictive, data-driven approach, we help
                businesses achieve sustainable growth. With over 50+ brands in
                our portfolio, we’ve generated 200% ROAS for our clients by
                crafting compelling stories and executing them flawlessly.
              </div>
            </div>
          </div>
        </div>
      </div>

      <OurExpertArticle data={WHAT_WE_OFFER} />
      <MarketingSubscriptionCard />

      <div className="container fadeIn">
        <div className="py-5">
          <div className={`lh-sm`}>
            <div className="text-center fw-bolder fs-1 w-75 m-auto pb-1">
              <span className="text-white">Why Choose Us ?</span>
            </div>
          </div>
          <div
            className={`d-flex overflow-auto gap-3 py-5 justify-content-center flex-wrap`}
          >
            {WHY_CHOOSE_US.map((row, rowIdx) => {
              return (
                <PrCard
                  key={`why-choose-us-${rowIdx}`}
                  className={"bot-col-4"}
                  name={row.name}
                  description={row.content}
                  icon={row?.icon}
                />
              );
            })}
          </div>
        </div>
        <ClientTestimonial data={CLIENT_TESTIMONIAL} />
        <HowItWorks data={HOW_IT_WORKS} />
      </div>
      <LogoVideoComponent />
      <Clients />
    </>
  );
};

export default HomePage;
