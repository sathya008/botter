"use client";

import CustomImage from "@/components/custom/Image";
import styles from "./styles.module.css";
import ClientTestimonial from "@/components/ClientTestimonial";
import FaQ from "../FAQ";
import BookYourConsultation from "@/components/custom/BookYourConsultation";

import HowItMakesCarousel from "@/components/How-it-works";
import WhyChooseUsCarousel from "@/components/Why-choose-us";

const WHAT_WE_OFFER = [
  {
    name: "Custom Marketing Strategy",
    content: "A complete roadmap designed for your business.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-8 h-8 text-purple-700"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20.25c4.556 0 8.25-3.694 8.25-8.25S16.556 3.75 12 3.75 3.75 7.444 3.75 12c0 1.635.474 3.16 1.29 4.447L3 21l4.553-2.04A8.217 8.217 0 0012 20.25z"
        />
      </svg>
    ),
  },
  {
    name: "Monthly, Quarterly, or Yearly Planners",
    content: "Clear, actionable plans your team can follow.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-8 h-8 text-purple-700"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 7V3m8 4V3M3 11h18M4 5h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z"
        />
      </svg>
    ),
  },
  {
    name: "Market Insights & Analytics",
    content: "Data-driven strategies to stay ahead of competitors.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-8 h-8 text-purple-700"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 3v18h18M7.5 16.5l3-3 2.25 2.25L19.5 9"
        />
      </svg>
    ),
  },
  {
    name: "Guidance for Your Team",
    content: "Ensure every member knows exactly what to do and when.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-8 h-8 text-purple-700"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m0 0a4 4 0 004-4V7a4 4 0 10-8 0v3a4 4 0 004 4zm6 0a4 4 0 004-4V7a4 4 0 10-8 0v3a4 4 0 004 4z"
        />
      </svg>
    ),
  },
];

const WHY_CHOOSE_US = [
  {
    name: "Proven Expertise",
    content: "We’ve crafted strategies for businesses across industries.",
    icon: "/Services/Marketing strategies/Why Choose us/Proven Expertise.png",
  },
  {
    name: "Tailored Solutions",
    content: "Your strategy is as unique as your business.",
    icon: "/Services/Marketing strategies/Why Choose us/Tailored Solutions.png",
  },
  {
    name: "Ongoing Support",
    content: "From strategy to execution, we’re with you every step of the way.",
    icon: "/Services/Marketing strategies/Why Choose us/Ongoing Support.png",
  },
];

const CLIENT_TESTIMONIAL = [
  {
    content:
      "The strategy they provided gave us a clear direction! Our in-house team executed it seamlessly, and we saw a 40% increase in leads within three months.",
    name: "Sanskar Dubey, Step Consultancy",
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
    question: "Do you only provide the strategy, or will you also execute it for us?",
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
    <>
      {/* Global background animation */}
      <div className="bg-animated-fullpage"></div>

      {/* Glassmorphism wrapper */}
      <div className="animated-bg">
        <div className="container">
          {/* Intro Section */}
          <section className="row align-items-center py-5 glass-card">
            <div className="col-lg-6 text-white">
              <h1 className="fs-3 mb-3">
                Your team is talented, but without a clear roadmap, it’s hard to achieve your marketing goals.
              </h1>
              <p>
                We provide comprehensive marketing strategies tailored to your business needs. Whether it’s a monthly,
                quarterly, or yearly plan, we’ll guide your team to execute campaigns with precision and purpose.
              </p>
            </div>
            <div className="col-lg-6">
              <CustomImage src="/Services/Marketing strategies/Marketing-Strategies.png" />
            </div>
          </section>

          {/* How It Works */}
          <section className="py-5 glass-card">
            <HowItMakesCarousel data={WHAT_WE_OFFER} />
          </section>

          {/* Who Is This For */}
          <section className="text-center text-white py-5 glass-card">
            <h2 className="pink_text mb-3">Who Is This For?</h2>
            <p>This is perfect for businesses with an in-house marketing team</p>
            <div className="row mt-4">
              {[
                { icon: "fa-lightbulb-o", text: "Struggles with planning or execution." },
                { icon: "fa-bullseye", text: "Needs a clear, actionable strategy to drive results." },
                { icon: "fa-line-chart", text: "Wants expert guidance to maximize their marketing efforts." },
              ].map((item, idx) => (
                <div className="col-md-4 mb-3" key={idx}>
                  <div className={`${styles.hoverCard} glass-card p-4`}>
                    <i className={`fa ${item.icon} fs-2 mb-3`}></i>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Why Choose Us Carousel */}
          <section className="py-5 glass-card">
            <WhyChooseUsCarousel data={WHY_CHOOSE_US} />
          </section>

          {/* Testimonials */}
          <div className="glass-card">
            <ClientTestimonial data={CLIENT_TESTIMONIAL} />
          </div>

          {/* FAQ */}
          <div className="glass-card">
            <FaQ data={FAQ_DATA} />
          </div>

          {/* CTA */}
          <div className="glass-card">
            <BookYourConsultation />
          </div>
        </div>
      </div>
    </>
  );
};

export default MarketingStrategies;
