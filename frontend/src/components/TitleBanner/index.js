"use client";

import styles from "./styles.module.css";
import BookDemoBtn from "../BookDemoBtn";
import { useEffect } from "react";

const TitleBanner = ({
  title,
  fontSize = "4.5rem",
  subTitle = "",
  introduction = "",
  height = "100vh",
  showContactUs = true,
  bgColor = "linear-gradient(90deg, rgba(110,64,231,1) 0%, rgba(137,158,216,1) 28%, rgba(89,133,184,1) 50%, rgba(83,197,166,1) 68%, rgba(19,107,126,1) 100%)",
}) => {
  useEffect(() => {
    document.body.style.setProperty("--bg-color", bgColor);
  }, []);
  return (
    <div
      className={`container-fluid custom-container-fluid ${styles.banner_bg} common-bg`}
    >
      <div
        id="carouselExampleDark"
        className="carousel carousel-dark slide"
        data-bs-ride="carousel"
        style={{ height: height ? height : "100vh" }}
      >
        <div
          className={`carousel-inner ${styles.carousel_inner} d-flex align-items-center`}
        >
          <div className={`carousel-item active`} data-bs-interval="10000">
            <div className="carousel-caption d-flex align-items-center justify-content-center">
              <div className="text-center w-75">
                <div
                  className={`${styles.banner_title} m-auto`}
                  style={{ fontSize: fontSize }}
                >
                  {title}
                </div>
                {subTitle && (
                  <div className={`${styles.banner_sub_title} m-auto py-3`}>
                    {subTitle}
                  </div>
                )}
                {introduction}
                {showContactUs && (
                  <div className={`row g-0 m-auto ${styles.banner_btn} py-5`}>
                    <div className="col-md-6">
                      <BookDemoBtn />
                    </div>
                    <div className="col-md-6 d-flex align-items-center justify-content-center py-3">
                      Meet Bot Promo
                      <i
                        className="fa fa-chevron-circle-right px-4"
                        aria-hidden="true"
                      ></i>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleBanner;
