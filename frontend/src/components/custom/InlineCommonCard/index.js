import styles from "./style.module.css";

const InlineCommonCard = ({ name, description, column = "col-md-3" }) => {
  return (
    <div className={`${column} col-12 text-white pt-2`}>
      <div className={`${styles.pricing_services_title}`}>
        <i class="fa fa-medium px-2 pink_text" aria-hidden="true"></i>
        {name}
      </div>
      <div className={`${styles.pricing_services_description} py-2`}>
        {description}
      </div>
    </div>
  );
};

export default InlineCommonCard;
