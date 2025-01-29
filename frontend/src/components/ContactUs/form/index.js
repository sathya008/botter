import CustomButton from "@/components/custom/CustomButton";

const ContactUsForm = () => {
  return (
    <>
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
    </>
  );
};

export default ContactUsForm;
