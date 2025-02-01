import B2BExporterVideo from "@/components/B2b-Exporter-Video";
import CustomImage from "@/components/custom/Image";
import Industries from "@/components/Industries";
import OfferPopUp from "@/components/OfferPopup";
import Branding from "@/components/Services/Branding";
import TitleBanner from "@/components/TitleBanner";

export async function generateMetadata({ params, searchParams }, parent) {
  const id = params.id;
  // const product = await fetchPosts();
  return {
    title: "Data-Driven Export Solutions | The Bot Agenc",
    description:
      "Our data-backed export solutions help manufacturers in petrochemical, construction, and pharmaceutical industries secure exclusive B2B leads in 3 global markets. Guaranteed enquiries or 100% money back within 6 months.",
    keywords:
      "Data-driven B2B export solutions, Custom machinery export services",
  };
}

const HOW_IT_WORKS = [
  {
    name: "Detailed Data Analysis",
    content:
      "Stop relying on guesswork. We analyze exporter data to identify the most profitable markets and ideal buyers for your product..",
  },
  {
    name: "Product Profiling & Detailing",
    content:
      "Present your products professionally to attract serious buyers who value customization.",
  },
  {
    name: "Performance Marketing for Exporters",
    content:
      "Targeted, data-backed campaigns to generate unique leads exclusively for your business.",
  },
  {
    name: "Risk-Free Guarantee",
    content:
      "No export enquiries within 6 months? We refund your entire investment—no questions asked.",
  },
];

const CLIENT_TESTIMONIAL = [
  {
    content:
      "We used to rely on exhibitions, but this service changed the game. Within 3 months, we expanded into 2 countries with exclusive leads. It’s efficient and reliable.",
    name: "Rajog Machinery",
  },
  {
    content:
      "Their data-driven approach replaced our outdated methods. Now we have consistent enquiries in the petrochemical sector, and our exports have grown tremendously.",
    name: "Chemiplant",
  },
  {
    content:
      "Trade shows weren’t working for us anymore. Their marketing campaigns helped us secure deals internationally while saving time and effort. Truly modern and effective!",
    name: "Groundscrew",
  },
];

const FAQ_DATA = [
  {
    question: "What does the ₹3 Lakh investment include?",
    ans: "It includes detailed export market research, product profiling, targeted performance marketing campaigns, and exclusive B2B lead generation.",
  },
  {
    question: "How does the money-back guarantee work?",
    ans: "If we fail to generate export enquiries for your business within 6 months, we’ll refund your entire investment.",
  },
  {
    question: "How are leads generated?",
    ans: "We use advanced performance marketing and data-driven strategies to connect you with buyers seeking your customized machinery.",
  },
  {
    question: "Who is this service best suited for?",
    ans: "Manufacturers and exporters of customized machinery or equipment in the petrochemical, construction, and pharmaceutical industries.",
  },
  {
    question: "  Why should I stop relying on trade shows and exhibitions?",
    ans: "Traditional methods are costly and time-consuming, with unpredictable outcomes. Our data-backed process guarantees faster, more effective results with less effort.",
  },
];

const OUR_RESULTS = [];

const INDUSTRIES_WE_SERVE = [
  {
    name: "Petrochemical",
    description: (
      <div>
        <div>Specialized equipment for refining and chemical processing</div>
      </div>
    ),
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Construction",
    description: (
      <div>
        <div>Advanced machines for infrastructure and building projects.</div>
      </div>
    ),
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Pharmaceutical Machinery",
    description: (
      <div>
        <div>Tailored solutions for pharma production needs.</div>
      </div>
    ),
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Pharmaceutical Industry",
    description:
      "Implementing data-driven marketing strategies to enhance brand visibility and drive sales in the competitive pharma market.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Construction Industry",
    description:
      "Developing targeted campaigns to showcase construction services and projects, attracting potential clients and investors.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Petrochemical Industry",
    description:
      "Crafting specialized marketing approaches to highlight petrochemical products and innovations, connecting with industry stakeholders.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Heavy Industrial Equipment",
    description:
      "Creating comprehensive marketing plans to promote heavy machinery, reaching key decision-makers in the industry.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Chemical Industry",
    description:
      "Designing strategic marketing initiatives to position chemical products effectively in the market, ensuring compliance and safety emphasis.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Heavy Metal Fabrication",
    description:
      "Showcasing fabrication capabilities through targeted marketing efforts, appealing to industries requiring custom metalwork solutions.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Solar Structuring",
    description:
      "Promoting solar structuring services and products, emphasizing sustainability and innovation to attract eco-conscious clients.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Tech Companies",
    description:
      "Implementing advanced digital marketing strategies to enhance online presence, user engagement, and lead generation for technology firms.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Digital Agencies",
    description:
      "Providing tailored marketing solutions to help agencies expand their client base and showcase their unique services effectively.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
  {
    name: "Consultancies",
    description:
      "Developing personalized marketing strategies to highlight consultancy expertise, attracting clients seeking specialized advisory services.",
    icon: <i class="fa fa-car pe-3" aria-hidden="true"></i>,
  },
];

const B2BExporterPage = () => {
  return (
    <>
      <TitleBanner
        title={
          "Export Your Custom Machinery to 3 Countries with Just ₹3 Lakhs!"
        }
        fontSize="3rem"
        subTitle="Guaranteed Export Enquiries or 100% Money Back in 6 Months"
        introduction={
          "It’s time to leave behind outdated methods and adopt a smarter, data-driven approach to take your export business global."
        }
        bgColor="linear-gradient(to top, #30cfd0 0%, #330867 100%)"
      />
      {/* <div className="">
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
                    Tired of the Old Ways of Generating Leads?
                  </h3>
                  <p className="card-text">
                    <ul className="">
                      <li className="py-1">
                        ❌ Are exhibitions, trade shows, and cold outreach
                        burning your time and money?
                      </li>
                      <li className="py-1">
                        ❌ Struggling to find reliable global buyers for your
                        customised machinery?
                      </li>
                      <li className="py-1">
                        ❌ Frustrated with unproductive leads that don’t
                        translate into sales?{" "}
                      </li>
                    </ul>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card mb-3">
            <div className="row g-0">
              <div className="col-md-4">
                <iframe
                  width="420"
                  height="315"
                  src="https://www.youtube.com/embed/wkaRICh0xnA"
                  frameborder="0"
                  allowfullscreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <B2BExporterVideo />

      <Industries
        howItWorks={HOW_IT_WORKS}
        clienTestimonialData={CLIENT_TESTIMONIAL}
        faqData={FAQ_DATA}
        whyChooseUs={[]}
        OurResults={[]}
        whatWeOffer={[]}
        bookConsultTitle="Take Your Export Business Global Today"
        bookConsultDescription=""
        whyChooseUsSubTitle={`We specialize in helping B2B exporters like you achieve
              international success with cutting-edge strategies tailored to
              modern markets. With our proven process, you’ll`}
        industriesWeServe={INDUSTRIES_WE_SERVE}
        exporterGuarantee={true}
      />
      <OfferPopUp />
    </>
  );
};

export default B2BExporterPage;
