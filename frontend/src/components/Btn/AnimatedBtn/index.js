import style from "./styles.module.css";

const AnimatedBtn = ({ onClick, title = "Watch Video" }) => {
  return (
    <span
      class={`${style.playbtn}`}
      onClick={() => {
        onClick();
      }}
    >
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      {title}
    </span>
  );
};

export default AnimatedBtn;
