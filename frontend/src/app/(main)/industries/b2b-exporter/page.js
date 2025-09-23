import B2BExporterVideo from "@/components/B2b-Exporter-Video";
import CustomImage from "@/components/custom/Image";
import Industries from "@/components/Industries";
import OfferPopUp from "@/components/OfferPopup";
import TitleBanner from "@/components/TitleBanner";

// Metadata for SEO
export async function generateMetadata({ params, searchParams }, parent) {
  return {
    title: "Data-Driven Export Solutions | The Bot Agency",
    description:
      "Our data-backed export solutions help manufacturers in petrochemical, construction, and pharmaceutical industries secure exclusive B2B leads in 3 global markets. Guaranteed enquiries or We guarantee results within 6 months.",
    keywords:
      "Data-driven B2B export solutions, Custom machinery export services",
  };
}

// How It Works Section
const HOW_IT_WORKS = [
  {
    name: "Detailed Data Analysis",
    content:
      "Stop relying on guesswork. We analyze exporter data to identify the most profitable markets and ideal buyers for your product.",
    icon: "/Industries/B2B Exporter/How It Works/Detailed Data Analysis.png",
  },
  {
    name: "Product Profiling & Detailing",
    content:
      "Present your products professionally to attract serious buyers who value customization.",
    icon: "/Industries/B2B Exporter/How It Works/Product-Profiling-&-Detailing.png",
  },
  {
    name: "Performance Marketing for Exporters",
    content:
      "Targeted, data-backed campaigns to generate unique leads exclusively for your business.",
    icon: "/Industries/B2B Exporter/How It Works/Performance-Marketing-for-Exporters.png",
  },
  {
    name: "Risk-Free Guarantee",
    content:
      "No export enquiries within 6 months? We refund your entire investment—no questions asked.",
    icon: "/Industries/B2B Exporter/How It Works/Risk-Free Guarantee.png",
  },
];

// Client Testimonials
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

// FAQ Data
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
    question: "Why should I stop relying on trade shows and exhibitions?",
    ans: "Traditional methods are costly and time-consuming, with unpredictable outcomes. Our data-backed process guarantees faster, more effective results with less effort.",
  },
];

// Industries We Serve
const INDUSTRIES_WE_SERVE = [
  {
    name: "Petrochemical",
    description: "Specialized equipment for refining and chemical processing",
    icon: (
      <CustomImage
        src={"/industries-we-serve-icons/Petrochemical.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  {
    name: "Pharmaceutical Industry",
    description:
      "Implementing data-driven marketing strategies to enhance brand visibility and drive sales in the competitive pharma market.",
    icon: (
      <CustomImage
        src={"/industries-we-serve-icons/Pharma Machinery & Packaging white.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  {
    name: "Construction Industry",
    description:
      "Developing targeted campaigns to showcase construction services and projects, attracting potential clients and investors.",
    icon: (
      <CustomImage
        src={"/industries-we-serve-icons/Construction-Industry.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  {
    name: "Heavy Industrial Equipment",
    description:
      "Creating comprehensive marketing plans to promote heavy machinery, reaching key decision-makers in the industry.",
    icon: (
      <CustomImage
        src={"/industries-we-serve-icons/Heavy-Industrial-Equipment.png"}
        wrapperClss="icon_size_png m-auto"
      />
    ),
  },
  // Add remaining industries as needed...
];

const B2BExporterPage = () => {
  return (
    <>
      {/* 🔹 Animated Full Page Background */}
      <div className="bg-animated-fullpage"></div>

      {/* 🔹 Glass Wrapper for Page Content */}
      <div className="animated-bg p-5">
        <TitleBanner
          title={"Export Your Custom Machinery to 3 Countries with Just ₹3 Lakhs!"}
          fontSize="3rem"
          subTitle="Guaranteed Export Enquiries or We guarantee results in 6 Months"
          introduction="It’s time to leave behind outdated methods and adopt a smarter, data-driven approach to take your export business global."
          bgColor="linear-gradient(to top, #30cfd0 0%, #330867 100%)"
        />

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
      </div>
    </>
  );
};

export default B2BExporterPage;
