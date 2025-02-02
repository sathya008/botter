"use client";

import styles from "./styles.module.css";
import BookDemoBtn from "../BookDemoBtn";
import { useEffect } from "react";

const CommonBanner = ({
  title = "All your marketing needs in one single monthly subscription",
  subTitle = "Crystal-clear hourly billing and hundreds of marketing and creative experts at your disposal. That's what you get when you sign up for thebot all-in-one marketing service.",
}) => {
  useEffect(() => {
    document.body.style.setProperty(
      "--bg-color",
      "linear-gradient(43deg, #1a2561 0%, #1c1d6a 74%, #fe9192 100%)"
    );
  }, []);
  return (
    <div className={`container ${styles.banner_bg} common-bg`}>
      <div
        id="carouselExampleDark"
        className="carousel carousel-dark slide"
        data-bs-ride="carousel"
        style={{ height: "90vh" }}
      >
        <div
          className={`carousel-inner ${styles.carousel_inner} d-flex align-items-center`}
        >
          <div className={`carousel-item active`} data-bs-interval="10000">
            <div className="carousel-caption d-flex align-items-center justify-content-center">
              <div className="text-center">
                <div className={`${styles.banner_title} py-5 m-auto fadeIn`}>
                  {title}
                </div>
                <div
                  className={`m-auto ${styles.banner_sub_title} pb-5 fadeIn`}
                >
                  {subTitle}
                </div>
                <div className={`row g-0 m-auto ${styles.banner_btn} fadeIn`}>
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
                {/* <div
                  className={`m-auto d-flex align-items-center ${styles.banner_btn}`}
                >
                  <div className="w-50">
                    <BookDemoBtn />
                  </div>
                  <div className={`w-50 ${styles.meet_promo_title}`}>
                    Meet Bot Promo
                    <i
                      class="fa fa-chevron-circle-right px-4"
                      aria-hidden="true"
                    ></i>
                  </div>
                </div> */}
              </div>

              {/* <div className="w-100">
                <div className={`${styles.banner_title}`}>
                  All your marketing needs in one single monthly subscription
                </div>
                <div className={`${styles.banner_sub_title} py-3`}>
                  MARKETING FOR UNSTOPPABLE GROWTH
                </div>
                <div className="row">
                  <div className="col-md-6 d-none d-lg-block pe-3">
                    <div className="d-flex align-items-center h-100">
                      <CustomImage src={"/lineArrow.svg"} />
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-6 pe-3">
                    <div className={`${styles.banner_sub_content} py-3`}>
                      Go to Market Strategy, Branding, Design, Development,
                      Content, Ads and all you need in one package from a
                      leading digital marketing company worldwide.
                    </div>
                    <BookDemoBtn />
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonBanner;
