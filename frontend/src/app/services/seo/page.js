import CustomImage from "@/components/custom/Image";
import Branding from "@/components/Services/Branding";
import TitleBanner from "@/components/TitleBanner";

const SERVICES_DATA = [
  {
    name: "Tech Development: Innovate, Automate, Elevate",
    children: [
      {
        name: "Business Process Audit",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "We analyze your existing processes to identify inefficiencies and opportunities for improvement.",
      },
      {
        name: "Custom Application Development",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "Tailor-made tech solutions designed to align with your business goals and optimize workflows.",
      },
      {
        name: "Automation & Dashboards",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "Simplify operations with dashboards for expense tracking, time management, and productivity enhancement.",
      },
      {
        name: "Proven Results",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "Clients save up to 5% in operational costs, boosting profitability and efficiency.",
      },
    ],
  },
  {
    name: "Brand Strategy & Development: Build a Brand That Inspires",
    children: [
      {
        name: "Brand Strategy",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "A well-defined roadmap that ensures your brand stands out and connects with the right audience.",
      },
      {
        name: "Brand Style Guides",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "Consistency is key—our style guides cover everything from fonts to tone, ensuring your brand is cohesive across all touchpoints.",
      },
      {
        name: "Brand Design",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "Eye-catching designs that resonate with your target audience and reflect your core values.",
      },
      {
        name: "Brand Development",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "From ideation to execution, we bring your brand to life with tailored strategies.",
      },
      {
        name: "Brand Management",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "Keep your brand relevant and impactful with ongoing management and evolution.",
      },
      {
        name: "Logo Design",
        icon: <i className="fa fa-btc" aria-hidden="true"></i>,
        description:
          "Memorable logos that make a lasting impression and establish a unique identity.",
      },
    ],
  },
];

const HOW_IT_WORKS = [
  {
    name: "Book a Free Appointment",
    content: "Click the button and pick a time that works for you.",
  },
  {
    name: "Get a Free Website Audit",
    content: "We’ll analyze your website and identify areas for improvement.",
  },
  {
    name: "Receive a Custom SEO Plan",
    content:
      "Our team will create a strategy designed to achieve your business goals.",
  },
  {
    name: "Watch Your Traffic and Leads Grow",
    content: "Enjoy consistent updates and measurable results.",
  },
];

const CLIENT_TESTIMONIAL = [
  {
    content:
      "Within 3 months, our website traffic doubled, and we started getting inquiries from new clients every day. Their SEO strategy works!",
    name: "Rajog Enterprises, Manufacturer",
  },
  {
    content:
      "As an IT services company, it’s critical to rank high in competitive keywords. This team delivered beyond our expectations.",
    name: "Step Tech, IT Solutions Provider",
  },
  {
    content:
      "I was struggling to get international leads, it became with them onboard.",
    name: "Chemiplant Engineering Company, Manufacturer",
  },
];

const FAQ_DATA = [
  {
    question: "How long does it take to see results?",
    ans: "SEO is a long-term strategy, but you’ll start noticing improvements within 1-3 months.",
  },
  {
    question: "What industries do you specialize in?",
    ans: "We specialize in SEO for manufacturers, IT companies, and other service providers in India.",
  },
  {
    question: "Can you optimize my website if it’s built on [Platform]?",
    ans: "Yes, we can work with platforms like WordPress, Shopify, Wix, and cs language like java, react, Node JS, Angular.",
  },
  {
    question: "Is there a consultation fee?",
    ans: "No, the consultation and website audit are completely free of charge!",
  },
];

const WHAT_WE_OFFER = [];

const WHY_CHOOSE_US = [
  {
    name: "Industry Expertise: Years of experience working with Indian manufacturers and IT firms.",
  },
  {
    name: "Proven Results: Websites optimized by us see a 30%-50% boost in organic traffic within the first few months.",
  },
  {
    name: "Custom Strategies: No cookie-cutter solutions—every plan is tailored to your industry and goals.",
  },
  {
    name: "Affordable Pricing: Get expert SEO services without breaking your budget.",
  },
  {
    name: "End-to-End Service: From auditing to implementation, we handle it all.",
  },
];

const OUR_RESULTS = [];

const SocialMediaMgmtPage = () => {
  return (
    <>
      <TitleBanner
        title={"Dominate Search Results with Expert SEO Services"}
        fontSize="3rem"
        subTitle="Helping Indian Manufacturers and IT Companies Rank Higher, Convert More, and Grow Faster"
        introduction={
          <>
            <div>
              Boost Your Online Visibility and Attract High-Quality Leads!
            </div>
            <div>
              Schedule a free consultation to unlock your growth potential.
            </div>
          </>
        }
        bgColor="linear-gradient(to top, #30cfd0 0%, #330867 100%)"
      />
      <div className="">
        <div className="container py-5">
          <div className="card mb-3">
            <div className="row g-0">
              <div className="col-md-4">
                <CustomImage
                  src={"/world.png"}
                  className="img-fluid rounded-start"
                  alt="..."
                />
              </div>
              <div className="col-md-8 d-flex align-items-center">
                <div className="card-body">
                  <h3 className="card-title">
                    Are You Struggling with These SEO Challenges?
                  </h3>
                  <p className="card-text">
                    <ul className="">
                      <li className="py-1">
                        Your website isn’t appearing on the first page of search
                        results.
                      </li>
                      <li className="py-1">
                        Potential customers are finding your competitors instead
                        of you.
                      </li>
                      <li className="py-1">
                        You’re getting traffic, but no leads or conversions.
                      </li>
                      <li className="py-1">
                        You’re unsure how to optimize your website for better
                        rankings.
                      </li>
                      <li className="py-1">
                        If this sounds familiar, you’re losing valuable business
                        every day!
                      </li>
                    </ul>
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="row g-0">
            <div className="col-md-6 col-12">
              <h1 className="fs-1 text-center">
                Are You Struggling with These SEO Challenges?
              </h1>
              <ul className="ul-align-center">
                <li className="py-1">
                  Your website isn’t appearing on the first page of search
                  results.
                </li>
                <li className="py-1">
                  Potential customers are finding your competitors instead of
                  you.
                </li>
                <li className="py-1">
                  You’re getting traffic, but no leads or conversions.
                </li>
                <li className="py-1">
                  You’re unsure how to optimize your website for better
                  rankings.
                </li>
                <li className="py-1">
                  If this sounds familiar, you’re losing valuable business every
                  day!
                </li>
              </ul>
            </div>
            <div className="col-md-6 col-12">aslkdjalskjd</div>
          </div> */}
        </div>
      </div>

      <Branding
        howItWorks={HOW_IT_WORKS}
        clienTestimonialData={CLIENT_TESTIMONIAL}
        faqData={FAQ_DATA}
        whyChooseUs={WHY_CHOOSE_US}
        OurResults={OUR_RESULTS}
        whatWeOffer={WHAT_WE_OFFER}
        bookConsultTitle="Your Competitors Are Ranking Higher—Why Aren’t You?"
        bookConsultDescription="Let’s change that. Our team is ready to help your business dominate search results."
      />
    </>
  );
};

export default SocialMediaMgmtPage;
