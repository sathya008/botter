import ContactUsBtn from "@/components/Btn/ContactUs";
import styles from "./style.module.css";

const DATA = [
  {
    plan_type: "Get started plan",
    name: "40 hours",
    time: "1-2 regular tasks",
    price: "$3200",
    per_hour: "$80",
    bg_class: "price_bg_first",
  },
  {
    plan_type: "Boost Plan",
    name: "40 hours",
    time: "1-2 regular tasks",
    price: "$3200",
    per_hour: "$80",
    bg_class: "price_bg_second",
  },
  {
    plan_type: "Full force plan",
    name: "40 hours",
    time: "1-2 regular tasks",
    price: "$3200",
    per_hour: "$80",
    bg_class: "price_bg_first",
  },
];

const Pricing = () => {
  return (
    <div className={styles.pricing_page_wrapper}>
      <div className={`container ${styles.pricing_container}`}>
        <div
          className={`text-white text-center m-auto ${styles.pricing_title}`}
        >
          Effortless <br /> marketing magic
          <br />
          <span className="pink_text">without the hidden costs</span>
        </div>
        <div
          className={`text-white text-center ${styles.pricing_sub_title} py-5`}
        >
          Grab the hours you need and use them however you fancy. With our
          all-inclusive monthly subscription, there are no hidden costs or
          surprise charges. Just pure marketing magic.
        </div>

        <div className="row">
          {DATA.map((pricing, marketingIdx) => {
            return (
              <div
                className="col-md-4 col-12 py-4 text-center"
                key={`marketing-${marketingIdx}`}
              >
                <div
                  className={`h-100 p-4 ${styles.plan_wrapper} ${
                    styles[pricing.bg_class]
                  }`}
                >
                  <div className={`${styles.plan_type} py-3`}>
                    <span
                      className={`border border-1 rounded-3 py-1 px-3 ${styles.plan_type_content}`}
                    >
                      {pricing.plan_type}
                    </span>
                  </div>

                  <div className={`${styles.plan_name} py-2`}>
                    {pricing.name}
                  </div>
                  <div className={`${styles.time_label}`}>{pricing.time}</div>
                  <div className={`${styles.plan_pricing} py-5`}>
                    <span className="fw-bolder">{pricing.price}</span>{" "}
                    <span className="fw-lighter">/ Month</span>
                    <div className={styles.plan_per_hr}>
                      {pricing.per_hour} per hour
                    </div>
                  </div>
                  <div className="py-3">
                    <ContactUsBtn />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
