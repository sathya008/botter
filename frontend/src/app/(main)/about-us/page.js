import CommonBanner from "@/components/CommonBanner";
import styles from "./styles.module.css";
import PrCard from "@/components/Pricing/PrPeople/PrCard";
import CustomImage from "@/components/custom/Image";
import Clients from "@/components/Clients";
import BookYourConsultation from "@/components/custom/BookYourConsultation";
import WhyChooseUsCarousel from "@/components/About-carousel";

export async function generateMetadata({ params, searchParams }, parent) {
  return {
    title: "About Us | The Bot Agency",
    description:
      "Have questions or need help? Get in touch with The Bot Agency's team for inquiries, consultations, or support. We're here to help you grow your business.",
    keywords: "About The Bot Agency",
  };
}

const AboutUsPage = () => {
  return (
    <div className="about-page-wrapper">
      {/* Full Page Animated Gradient Background */}
      <div className="bg-animated-fullpage"></div>

      {/* Page Content */}
      <div className="animated-bg">
        <CommonBanner
          title={<span className="fw-normal">Your Brand. Our Strategy. Global Impact.</span>}
          subTitle={
            <div>
              At The Bot Agency, we don't just create marketing strategies—we
              engineer business growth. We specialize in global branding, B2B lead
              generation, and digital marketing for exporters, SaaS companies, and
              agency owners who want to scale internationally and dominate their
              industries.
              <br />
              Our story began with a vision—one that grew from real-world experience.
            </div>
          }
        />

        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12">
              <div className={`${styles.how_it_started_container} p-4 p-md-5 text-white`}>
                <h1 className="pink_text">How It Started?</h1>
                <hr className="mt-4 mb-4" />
                <div className="py-2">
                  Our founder, <span className="fw-bolder pink_text">Evangelin Gladin,</span> 
                  has over 19 years of experience in international sales & marketing. 
                  She helped businesses across India, the Gulf, and African markets 
                  scale with strategic marketing, brand positioning, and business expansion.
                </div>
                <div className="py-2">
                  As she consulted companies across multiple industries, she saw a major gap—businesses with incredible products and services often struggled to position themselves globally, generate quality leads, and establish a strong brand presence.
                </div>
                <div className="py-2">
                  This realization led to a powerful idea: What if we could build a system that helps businesses scale beyond borders with a proven digital-first approach?
                </div>
                <div className="py-2">
                  The Bot Agency was born—built to help businesses like yours grow with cutting-edge digital marketing strategies, branding, and sales automation.
                </div>
                <div className="py-2">
                  We didn’t start as an agency—we started as a mission. A mission to help businesses break barriers, create impactful brands, and generate high-value clients globally
                </div>
              </div>
            </div>
          </div>

          <WhyChooseUsCarousel />

          <div className="row align-items-center my-4 my-md-5">
            <div className="col-md-5 text-center">
              <CustomImage src={"/about-us/Our-vision.png"} className="img-fluid" alt="Our Vision" />
            </div>
            <div className="col-md-7 lh-sm text-white py-3 py-md-0">
              <div className="fw-bolder display-6 pink_text">Our Vision</div>
              <div className="fw-normal py-3 fs-5">
                To empower exporters, SaaS companies, and agencies with B2B digital marketing strategies that scale revenue, generate high-value leads, and build global brands.
              </div>
            </div>
          </div>

          <div className="row align-items-center my-4 my-md-5 flex-md-row-reverse">
            <div className="col-md-5 text-center">
              <CustomImage src={"/about-us/Our-mission.png"} className="img-fluid" alt="Our Mission" />
            </div>
            <div className="col-md-7 lh-sm text-white py-3 py-md-0">
              <div className="fw-bolder display-6 pink_text">Our Mission</div>
              <div className="fw-normal py-3 fs-5">
                To help Indian businesses increase online visibility, generate global buyers, and expand internationally through intelligent digital marketing, automation, and branding solutions.
              </div>
            </div>
          </div>

          <div className={`${styles.founder_bg} text-white mt-5 p-4 p-md-5`}>
            <div className="fw-bolder display-6">
              Meet the Founder – <span className="text-white">Evangelin Gladin</span>
            </div>
            <hr />
            <div className="row">
              <div className="col-lg-9">
                <div className="py-2">
                  <span className="text-white fw-bolder">Evangelin Gladin</span>, a seasoned international sales & marketing strategist, has spent 19 years helping businesses expand globally.
                </div>
                <div className="py-2">
                  She realized most businesses struggle with digital transformation, lead generation, and global positioning.
                </div>
                <div className="py-2">
                  This led to The Bot Agency—a high-impact digital growth partner for businesses ready to scale.
                </div>
                <div className="py-2">
                  Achievements:
                  <ul className="mt-2">
                    <li>Helped 50+ businesses grow with digital marketing & branding.</li>
                    <li>Developed marketing frameworks for global expansion.</li>
                    <li>Generated consistent revenue growth for exporters, SaaS founders, and agencies.</li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 d-flex justify-content-center align-items-start mt-4 mt-lg-0">
                <div className={styles.about_us_founder_img_container}>
                  <CustomImage src={"/profile/Evangelin-Gladin.jpeg"} alt="Evangelin Gladin" className="img-fluid rounded" />
                </div>
              </div>
            </div>
          </div>

          <div className="py-5">
            <Clients />
          </div>

          <BookYourConsultation
            name={"Let's Scale Your Business to the Next Level!"}
            description={"Ready to expand globally? Let's build your brand & 10X your growth!"}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
