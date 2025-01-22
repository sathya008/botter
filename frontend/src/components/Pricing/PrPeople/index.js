"use client";

import { useRef } from "react";
import styles from "./styles.module.css";
const PrPeople = () => {
  const prPeopleRef = useRef();

  const scroll = (scrollOffset) => {
    prPeopleRef.current.scrollLeft += scrollOffset;
  };

  return (
    <div>
      <div className="py-5">
        <div className={`${styles.pricing_services_wrapper_title} lh-sm`}>
          <div className="pink_text text-center fw-bolder fs-1">
            no matter what plan you choose
          </div>
          <div className="text-center text-white fw-bolder fs-1">
            All the good stuff you get,
          </div>
        </div>
      </div>
      <div
        className={`d-flex overflow-auto gap-3 ${styles.pr_people_wrapper}`}
        ref={prPeopleRef}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((prPeopleTile, prPeopleTileIdx) => {
          return (
            <div
              className={`py-3 text-center ${styles.pricing_people_tile}`}
              key={`pr-people-${prPeopleTileIdx}`}
            >
              <div
                className={`text-center ${styles.pricing_people_tile_title}`}
              >
                <i class="fa fa-medium px-2 pink_text" aria-hidden="true"></i>
              </div>
              <div
                className={`text-center ${styles.pricing_people_tile_sub_title} py-2`}
              >
                Every service under the sun
              </div>
              <div
                className={`text-center ${styles.pricing_people_tile_sub_description} py-3`}
              >
                You get your own personal marketing strategist ready to listen
                and help you plan your brand's every move.
              </div>
            </div>
          );
        })}
      </div>
      <div className={`text-center ${styles.pr_control_icons} text-white py-3`}>
        <i
          class="fa fa-chevron-circle-left px-2 cursor-pointer"
          aria-hidden="true"
          onClick={() => scroll(-100)}
        ></i>
        <i
          class="fa fa-chevron-circle-right px-2 cursor-pointer"
          aria-hidden="true"
          onClick={() => scroll(100)}
        ></i>
      </div>
    </div>
  );
};

export default PrPeople;
