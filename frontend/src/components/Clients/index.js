"use client";
import { useRef } from "react";
import styles from "./styles.module.css";
import CustomImage from "../custom/Image";

const CLIENT_LOGO = [
  "/clients/ashish-book-logo.png",
  "/clients/chemiplant-logo.png",
  "/clients/Creative-Axis.png",
  "/clients/Entropi-logo.png",
  "/clients/EYC-A.png",
  "/clients/EYC.png",
  "/clients/Gabrin-logo.png",
  "/clients/green-heap.png",
  "/clients/Iyer-Idly.png",
  "/clients/kores-logo.png",
  "/clients/MakinExports.png",
  "/clients/Mannai-CDRC.png",
  "/clients/mannai-logo.png",
  "/clients/medi-sure.png",
  "/clients/ORPHEUS logo.jpg",
  "/clients/Prakash-Enterprises.png",
  "/clients/Rajog-E logo.png",
  "/clients/Rajog-G-logo.png",
  "/clients/RPLUS CRM logo.jpg",
  "/clients/SAR-international.png",
  "/clients/secured365.png",
  "/clients/Serene.png",
  "/clients/step-Digital-.png",
  "/clients/Step-production.png",
  "/clients/Super-Coats-Logo.png",
  "/clients/TBHC logo.jpg",
  "/clients/thrsdality-logo.png",
  "/clients/Urban-design.png",
  "/clients/VOW.png",
  "/clients/yagnam-logo.png",
  "/clients/Yugma-logo.png",
];

const Clients = () => {
  const bannerServicesRef = useRef();

  const scrollBannerServices = (scrollOffset) => {
    bannerServicesRef.current.scrollLeft += scrollOffset;
  };

  return (
    <>
      <div
        className={`d-flex overflow-auto pt-5 gap-5 hide-scroll`}
        ref={bannerServicesRef}
      >
        <div className={`d-flex ${styles.track}`}>
          {CLIENT_LOGO?.map((client, clientIdx) => {
            return (
              <div className={styles.client_logo_wrapper}>
                <CustomImage
                  src={client}
                  key={`client-img-${clientIdx}`}
                  wrapperClss={styles.img_container}
                  alt={client.split("/")[2]}
                />
              </div>
            );
          })}
        </div>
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
    </>
  );
};

export default Clients;
