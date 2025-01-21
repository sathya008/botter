import Link from "next/link";
import CustomImage from "../custom/Image";
import style from "./styles.module.css";

const OurExpertArticle = () => {
  return (
    <div className={`container-fluid custom-container-fluid pt-5`}>
      <h1 className={`${style.article_heading} pink_text pt-2`}>
        Our Articles
      </h1>
      <div className="row g-4">
        {[1, 2, 3, 4, 5, 6].map((blog, blogIdx) => {
          return (
            <div key={`blog-${blogIdx}`} className={`col-sm-6 col-md-3`}>
              <div className={`${style.article_bg}`}>
                <div className="p-3 border border-1 rounded-3">
                  <div className="px-3">
                    <span className="badge bg-primary">Primary</span>
                  </div>
                  <div className="p-3 border-1 rounded-1">
                    <CustomImage src={`/blog/image.png`} />
                  </div>
                  <div className={`px-3 ${style.article_title}`}>
                    Attracted $20,000,000 Worth Of Clients For HTX.
                  </div>
                  <div className="px-3">
                    <Link
                      href={""}
                      className={
                        "d-flex pink_text align-items-center justify-content-between py-3"
                      }
                    >
                      <span>Read the article</span>
                      <span>
                        <CustomImage src={"/rightArrowPink.svg"} />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OurExpertArticle;
