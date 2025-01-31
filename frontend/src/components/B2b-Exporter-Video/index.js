"use client";
import { useState } from "react";
import style from "./styles.module.css";
import OutLinedButton from "../custom/OutLinedButton";
import AnimatedBtn from "../Btn/AnimatedBtn";

const B2BExporterVideo = () => {
  const [showVideoComponent, setShowVideoComponent] = useState(true);

  return (
    <>
      {!showVideoComponent && (
        <div className={`${style.video_wrapper} my-auto`}>
          <div className="d-flex justify-content-end align-items-end h-100">
            <AnimatedBtn
              onClick={() => {
                setShowVideoComponent(true);
              }}
            />
          </div>
        </div>
      )}

      {showVideoComponent && (
        <div className={`${style.video_wrapper}`}>
          <div className="d-flex justify-content-end">
            <i
              className="fa fa-times cursor-pointer"
              aria-hidden="true"
              onClick={() => setShowVideoComponent(false)}
            ></i>
          </div>
          <iframe
            src="https://www.youtube.com/embed/wkaRICh0xnA"
            frameborder="0"
            allowfullscreen="allowfullscreen"
            mozallowfullscreen="mozallowfullscreen"
            msallowfullscreen="msallowfullscreen"
            oallowfullscreen="oallowfullscreen"
            webkitallowfullscreen="webkitallowfullscreen"
            width={"100%"}
            height={"100%"}
          />
        </div>
      )}
    </>
  );
};

export default B2BExporterVideo;
