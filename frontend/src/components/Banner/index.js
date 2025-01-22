"use client";

import Image from "next/image";
import styles from "./styles.module.css";
import CustomImage from "../custom/Image";
import CustomButton from "../custom/CustomButton";
import BookDemoBtn from "../BookDemoBtn";
import { useEffect, useRef } from "react";

const BANNER_SERVICES = [
  {
    name: "Top Startup",
    content: "Top Digital Marketing Agencies For Startups",
  },
  {
    name: "Sortlist",
    content: "Best Advertising Agency In The World",
  },
  {
    name: "Fintech Drift",
    content: "Best Marketing Agencies For Fintech Companies",
  },
  {
    name: "Influencing",
    content: "Best Digital Agency for Influencer Marketing",
  },
  {
    name: "Best Agency",
    content: "Best Digital Agency for Email Marketing",
  },
];

const Banner = () => {
  const bannerServicesRef = useRef();
  useEffect(() => {
    document.body.style.setProperty(
      "--bg-color",
      "linear-gradient(90deg, #04041e 5%,rgb(35, 35, 89) 24%, #000000 100%)"
    );
  }, []);

  const scrollBannerServices = (scrollOffset) => {
    bannerServicesRef.current.scrollLeft += scrollOffset;
  };

  return (
    <div className={`container-fluid custom-container-fluid`}>
      <div
        id="carouselExampleDark"
        className="carousel carousel-dark slide"
        data-bs-ride="carousel"
        style={{ height: "100vh" }}
      >
        <div
          className={`carousel-inner ${styles.carousel_inner} d-flex align-items-center`}
        >
          <div className={`carousel-item active`} data-bs-interval="10000">
            <div className={`${styles.banner_bg} m-auto`}></div>

            <div className="carousel-caption d-flex align-items-center">
              <div className="w-100">
                <div className={`${styles.banner_title}`}>Explore our MaaS</div>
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
                <div
                  className={`d-flex overflow-auto pt-5 gap-5 ${styles.banner_services_tile}`}
                  ref={bannerServicesRef}
                >
                  {BANNER_SERVICES.map((bannerObj, dataIdx) => {
                    return (
                      <div
                        key={`banner-${dataIdx}`}
                        className={`${styles.banner_services_wrapper} px-3 border border-1 rounded-1 d-flex align-items-center`}
                      >
                        <div>
                          <div
                            className={`${styles.banner_services_wrapper_title}`}
                          >
                            {bannerObj.name}
                          </div>
                          <div
                            className={`${styles.banner_services_wrapper_content} py-2`}
                          >
                            {bannerObj.content}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div
                  className={`text-center ${styles.services_control_icons} text-white`}
                >
                  <i
                    class="fa fa-chevron-circle-left px-2 cursor-pointer"
                    aria-hidden="true"
                    onClick={() => scrollBannerServices(-100)}
                  ></i>
                  <i
                    class="fa fa-chevron-circle-right px-2 cursor-pointer"
                    aria-hidden="true"
                    onClick={() => scrollBannerServices(100)}
                  ></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
