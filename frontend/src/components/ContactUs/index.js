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
            Ready to take your marketing to the next level?
          </div>
          <div className={`pt-4 pb-4 ${style.contact_content_sub_title}`}>
            Book a demo and discovery call to get a look at:
          </div>
          <div className={`${style.contact_content_li}`}>
            <div className="py-2">How It Works</div>
            <div className="py-2">
              &#10003; Book a Consultation: Let’s understand your challenges and
              goals.
            </div>
            <div className="py-2">
              &#10003; Data-Driven Analysis: We dive into the numbers to craft a
              strategy tailored to your business.
            </div>
            <div className="py-2">
              &#10003; Execute & Grow: Watch your startup thrive with our
              fail-proof strategies.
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
