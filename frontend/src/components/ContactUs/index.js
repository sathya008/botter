import CustomButton from "../custom/CustomButton";
import style from "./styles.module.css";

const ContactUs = () => {
  return (
    <div
      className={`container-fluid custom-container-fluid text-color-white py-5  ${style.contact_us_container}`}
    >
      <div className="row g-0 py-2">
        <div className="col-md-6 col-sm-12">
          <div className={`${style.contact_content_title}`}>
            Transform Your Business with Our Marketing Solutions
          </div>
          <div className={`pt-4 pb-4 ${style.contact_content_sub_title}`}>
            Schedule a personalized demo and discovery call to explore:{" "}
          </div>
          <div className={`${style.contact_content_li}`}>
            <div className="py-2">
              &#10003; How our advanced bot agency operates to deliver
              exceptional results.
            </div>
            <div className="py-2">
              &#10003; Ways to scale your marketing efficiently—better, faster,
              and more cost-effectively.
            </div>
            <div className="py-2">
              &#10003; The perfect subscription plan tailored to meet your
              unique needs.
            </div>
          </div>
          <div className={`pt-4 pb-4 ${style.contact_content_sub_title}`}>
            Take the first step toward smarter marketing today!
          </div>
          <div
            className={`text-start py-3 px-3 ${style.bg_white} text-black border border-1 rounded-3`}
          >
            <div className="fs-6 fw-normal">
              <div className="">
                <i class="fa fa-phone pe-4" aria-hidden="true"></i>
                <span>+91 9619905777</span>
              </div>
              <div className="py-2">
                <i class="fa fa-envelope pe-4" aria-hidden="true"></i>
                <span>harry@thebot.agency</span>
              </div>
              <div>
                <i class="fa fa-map-marker pe-4" aria-hidden="true"></i>
                <span>
                  Aaradhya Square B Wing 1005, Naidu Colony, Ghatkopar East
                  Mumbai 400075.
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className={`col-md-6 col-sm-12 ${style.contact_us_form_p}`}>
          <div
            className="p-3 border border-1 rounded-1"
            style={{ background: "white", color: "black" }}
          >
            <div className="container">
              <div className="form py-4">
                <div className={`${style.contact_form_title} py-3`}>
                  BOOK A CALL WITH US
                </div>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="firstName"
                    placeholder="First Name"
                  />
                  <label htmlFor="firstName">First Name</label>
                </div>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    id="lastName"
                    placeholder="Last Name"
                  />
                  <label htmlFor="lastName">Last Name</label>
                </div>
                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className="form-control"
                    id="workEmail"
                    placeholder="Work Email"
                  />
                  <label htmlFor="floatingInput">Work Email</label>
                </div>
                <div className="form-floating mb-3">
                  <textarea
                    className="form-control"
                    placeholder="What tasks would you like to solve?"
                    id="floatingTextarea2"
                  ></textarea>
                  <label htmlFor="floatingTextarea2">
                    What tasks would you like to solve?
                  </label>
                </div>
                <div className="mb-3 mt-5">
                  <CustomButton title={`Book Demo`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
