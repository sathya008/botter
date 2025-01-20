"use client";

const { default: CustomButton } = require("../custom/CustomButton");

const BookDemoBtn = () => {
  return (
    <CustomButton
      title={`Book a Demo`}
      onClick={() => {
        console.log("kjsahdjksahd");
      }}
    />
  );
};

export default BookDemoBtn;
