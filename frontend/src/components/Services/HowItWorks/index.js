"use client";

import { useRef } from "react";

const { default: PrCard } = require("@/components/Pricing/PrPeople/PrCard");

const HowItWorks = ({ data = [], col = "col-md-3 col-12" }) => {
  const howItWorksRef = useRef();

  const scroll = (scrollOffset) => {
    howItWorksRef.current.scrollLeft += scrollOffset;
  };

  return (
    <div className="py-5">
      <div className={`lh-sm`}>
        <div className="text-center fw-bolder fs-1 w-75 m-auto pb-1">
          <span className="text-white">How It Works ? </span>
        </div>
      </div>
      <div
        className={`d-flex overflow-auto gap-3 pt-5 pb-2 hide-scroll justify-content-center flex-wrap`}
        ref={howItWorksRef}
      >
        {data.map((row, rowIdx) => {
          return (
            <PrCard
              key={`what-we-offer-${rowIdx}`}
              className={col}
              name={row.name}
              description={row.content}
              icon={row?.icon ? row?.icon : null}
            />
          );
        })}
      </div>
      <div className="d-none-sm">
        <div class="d-flex justify-content-end fs-1 text-white justify-content-center">
          <i
            class="fa fa-chevron-circle-left px-2 cursor-pointer"
            aria-hidden="true"
            onClick={() => scroll(-500)}
          ></i>
          <i
            class="fa fa-chevron-circle-right px-2 cursor-pointer"
            aria-hidden="true"
            onClick={() => scroll(500)}
          ></i>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
