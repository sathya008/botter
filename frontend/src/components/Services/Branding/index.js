import CustomSubscriptionCard from "@/components/custom/CustomSubscriptionCard";
import styles from "./styles.module.css";
import CustomImage from "@/components/custom/Image";
import PrCard from "@/components/Pricing/PrPeople/PrCard";
import ClientTestimonial from "@/components/ClientTestimonial";
import BookYourConsultation from "@/components/custom/BookYourConsultation";
import FaQ from "../FAQ";
import HowItWorks from "../HowItWorks";
import WhatWeOffer from "../WhatWeOffer";
import SectionWithImage from "@/components/custom/SectionWithImage";

const Branding = ({
  serviceData = [],
  whyChooseUs = [],
  whatWeOffer = [],
  OurResults = [],
  howItWorks = [],
  clienTestimonialData = [],
  faqData = [],
  whatSetsUp = [],
  bookConsultTitle = "CTA: Your Growth Journey Begins Here",
  bookConsultDescription = "Let us design a future-proof brand and build tech solutions that elevate your business!",
  whyChooseUsSubTitle = "",
}) => {
  return (
    <div className={styles.brading_bg}>
      <div className="container">
        {serviceData?.length > 0 && (
          <div className={`${styles.brading_title} lh-sm`}>
            <div className="text-center fw-bolder fs-1 w-75 m-auto pb-5">
              <span className={`text-white`}>Our Services </span>
            </div>
          </div>
        )}

        {serviceData.map((service, serviceIdx) => {
          return (
            <div key={`services-${serviceIdx}`}>
              <div className="fw-bolder fs-3 text-white pb-2 pt-1">
                {service.name}
              </div>
              <div className="row">
                {service?.children?.map((serviceChild, serviceChildIdx) => {
                  return (
                    <CustomSubscriptionCard
                      name={serviceChild.name}
                      description={serviceChild.description}
                      icon={serviceChild.icon}
                      key={`services-child-${serviceChildIdx}`}
                      label=""
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
        {whyChooseUs?.length > 0 && (
          <div className="text-center text-white">
            <div className="fw-bolder fs-1 pt-4">Why Choose Us</div>
            {whyChooseUsSubTitle && (
              <div className="fs-4 py-4 pink_text">{whyChooseUsSubTitle}</div>
            )}
            <div className="row g-3 fs-5">
              {whyChooseUs?.map((why_choose_us, why_choose_idx) => {
                return (
                  <div
                    className="col-md-4 col-12 d-flex align-items-stretch"
                    key={`why-choose-us-${why_choose_idx}`}
                  >
                    {/* <div className="h-100 p-4">
                      <i className="fa fa-check pe-2" aria-hidden="true"></i>
                      {why_choose_us.name}
                    </div> */}
                    <div
                      className="card p-3"
                      // style="width: 18rem;"
                      // style={{ width: "18rem" }}
                      key={`why-choose-us-${why_choose_idx}`}
                      style={{
                        background: "transparent",
                        borderColor: "white",
                      }}
                    >
                      <div className="card-body ">
                        <h5 className="card-title text-white fs-3">
                          <span className="step">{why_choose_idx + 1}</span>
                        </h5>
                        <h6 className="card-subtitle mb-2 text-white fs-4 py-3">
                          {why_choose_us.name}
                        </h6>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {whatWeOffer?.length > 0 && (
          <WhatWeOffer
            data={whatWeOffer}
            col={` bot-col-12 ${
              whatWeOffer?.length > 3 ? "bot-col-4" : "bot-col-3"
            }`}
          />
        )}

        {whatSetsUp?.length > 0 && (
          <div className="text-center text-white">
            <div className="fw-bolder fs-1 py-4">What Sets Us Apart</div>
            <div className="row g-3 fs-5">
              {whatSetsUp?.map((results, resultsIdx) => {
                return (
                  <div
                    className="col-md-4 col-12"
                    key={`what-sets-up-${resultsIdx}`}
                  >
                    <div className="h-100 p-4">
                      <i className="fa fa-check pe-2" aria-hidden="true"></i>
                      {results.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {howItWorks?.length > 0 && (
          <HowItWorks
            data={howItWorks}
            col={` bot-col-12 ${
              howItWorks?.length > 3 ? "bot-col-4" : "bot-col-3"
            }`}
          />
        )}

        {OurResults?.length > 0 && (
          <div className="text-center text-white pb-5">
            <div className="fw-bolder fs-1 py-4">Our Results</div>
            <div className="row g-3 fs-5">
              {OurResults?.map((results, resultsIdx) => {
                return (
                  <div
                    className="col-md-4 col-12"
                    key={`results-${resultsIdx}`}
                  >
                    <div
                      className="card mb-3"
                      style={{
                        background: "transparent",
                        borderColor: "white",
                      }}
                    >
                      <div className="row g-0">
                        <div className="col-md-4">
                          <CustomImage src={"/world.png"} />
                        </div>
                        <div className="col-md-8 d-flex align-items-center">
                          <div className="card-body ">
                            <div className="card-text text-white">
                              {results.name}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* <div className="h-100 p-4">
                      <i className="fa fa-check pe-2" aria-hidden="true"></i>
                      {results.name}
                    </div> */}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {clienTestimonialData?.length > 0 && (
          <ClientTestimonial data={clienTestimonialData} />
        )}

        {faqData?.length > 0 && <FaQ data={faqData} />}
        <BookYourConsultation
          name={bookConsultTitle}
          description={bookConsultDescription}
        />
      </div>
    </div>
  );
};

export default Branding;
