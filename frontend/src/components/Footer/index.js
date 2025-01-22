import CustomImage from "../custom/Image";
import style from "./styles.module.css";
import logoStyle from "../NavBar/styles.module.css";
import { COMPANY, INDUSTRIES, SERVICES } from "../NavBar";

const Footer = () => {
  return (
    <footer
      className={`container-fluid custom-container-fluid text-color-white footer mt-auto py-3 text-white ${style.footer_container}`}
    >
      <div className="row g-0 pt-4">
        <div className="col-md-2">
          <CustomImage
            src={"/bot-logo-white.png"}
            wrapperClss={logoStyle.logo_img_container}
            height="auto"
            width="8vw"
          />
        </div>
        <div className="col-md-2">
          <div className={`${style.footer_menu_header} pink_text`}>
            Services
          </div>
          {SERVICES.map((service, serviceIdx) => {
            return (
              <div
                className={`${style.footer_a} py-1`}
                key={`services-footer-${serviceIdx}`}
              >
                <a className="dropdown-item nav-dropdown-item" href="#">
                  {service?.name}
                </a>
              </div>
            );
          })}
        </div>
        <div className="col-md-2">
          <div className={`${style.footer_menu_header} pink_text`}>
            Industries
          </div>
          {INDUSTRIES.map((industry, industryIdx) => {
            return (
              <div
                className={`${style.footer_a} py-1`}
                key={`services-footer-${industryIdx}`}
              >
                <a className="dropdown-item nav-dropdown-item" href="#">
                  {industry.name}
                </a>
              </div>
            );
          })}
        </div>
        <div className="col-md-2">
          <div className={`${style.footer_menu_header} pink_text`}>Company</div>
          {COMPANY.map((companyRow, companyRowIdx) => {
            return (
              <div
                className={`${style.footer_a} py-1`}
                key={`company-footer-${companyRowIdx}`}
              >
                <a className="dropdown-item nav-dropdown-item" href="#">
                  {companyRow.name}
                </a>
              </div>
            );
          })}
        </div>
        <div className="col-md-4">
          <div className={`${style.footer_menu_header} pink_text`}>
            Follow Us On
          </div>
          <div className="py-1">
            <a href="#" className={`pe-2`}>
              <i
                className={`fa fa-3x fa-facebook-square ${style.share_button}`}
              ></i>
            </a>
            <a href="#" className={`px-2`}>
              <i
                className={`fa fa-3x fa-twitter-square ${style.share_button}`}
              ></i>
            </a>
            <a href="#" className={`px-2`}>
              <i
                className={`fa fa-3x fa-linkedin-square ${style.share_button}`}
              ></i>
            </a>
            <a href="#" className={`px-2`}>
              <i
                className={`fa fa-3x fa-google-plus-square ${style.share_button}`}
              ></i>
            </a>
            <a href="#" className={`ps-2`}>
              <i
                className={`fa fa-3x fa-envelope-square ${style.share_button}`}
              ></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
