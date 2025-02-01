import Link from "next/link";
import styles from "./style.module.css";

const InlineCommonCard = ({
  name,
  description,
  column = "col-md-3",
  link = "#",
}) => {
  return (
    <div className={`${column} col-12 text-white pt-2`}>
      <Link href={link}>
        <div className={`${styles.pricing_services_title} pink_text`}>
          <i class="fa fa-medium px-2 pink_text" aria-hidden="true"></i>
          {name}
        </div>
        <div
          className={`${styles.pricing_services_description} pb-2 pt-1 pe-2`}
        >
          {description}
        </div>
      </Link>
    </div>
  );
};

export default InlineCommonCard;
