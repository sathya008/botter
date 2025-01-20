import CustomImage from "@/components/custom/Image";
import style from "./style.module.css";
import CommonBanner from "@/components/CommonBanner";
import TitleBanner from "@/components/TitleBanner";
import Link from "next/link";

const BLOG_LIST = [
  {
    name: "7 Best Crowdfunding Marketing Agencies to Turn Ideas Into Reality",
    date: new Date(),
    time_to_read: "12 mins",
    written_by: "The Bot",
    slug: "7-best-crowdfunding-marketing-agencies-to-turn-ideas-into-reality",
  },
  {
    name: "7 Best Crowdfunding Marketing Agencies to Turn Ideas Into Reality",
    date: new Date(),
    time_to_read: "12 mins",
    written_by: "The Bot",
    slug: "7-best-crowdfunding-marketing-agencies-to-turn-ideas-into-reality",
  },
  {
    name: "7 Best Crowdfunding Marketing Agencies to Turn Ideas Into Reality",
    date: new Date(),
    time_to_read: "12 mins",
    written_by: "The Bot",
    slug: "7-best-crowdfunding-marketing-agencies-to-turn-ideas-into-reality",
  },
  {
    name: "7 Best Crowdfunding Marketing Agencies to Turn Ideas Into Reality",
    date: new Date(),
    time_to_read: "12 mins",
    written_by: "The Bot",
    slug: "7-best-crowdfunding-marketing-agencies-to-turn-ideas-into-reality",
  },
];

const BlogListPage = () => {
  return (
    <>
      <TitleBanner title={`The Bot Blog`} />
      <div
        className={`container-fluid custom-container-fluid ${style.blog_page_bg} py-5`}
      >
        <div className={`container`}>
          <div className="row g-0">
            {BLOG_LIST.map((blog, blogIdx) => {
              return (
                <div className="col-md-3 col-sm-12" key={`blog-${blogIdx}`}>
                  <div className={`${style.blog_container}`}>
                    <CustomImage
                      src={"/blog/blog.png"}
                      imgClass={style.blog_img}
                      wrapperClss={style.img_wrapper}
                    />
                    <div className="px-3">
                      <div className={`${style.blog_item__info} pb-2`}>
                        <span className="pe-2">
                          {blog.date.toISOString().split("T")[0]}
                        </span>
                        <span>
                          <i
                            className={`fa fa-circle ${style.dot_icon} pe-2`}
                            aria-hidden="true"
                          ></i>
                          {blog.time_to_read}
                        </span>
                      </div>
                      <div className={`${style.blog_title}`}>
                        <Link href={`/blogs/${blog.slug}`}>{blog.name}</Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogListPage;
