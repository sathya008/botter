import CustomImage from "@/components/custom/Image";
import style from "./style.module.css";
import CommonBanner from "@/components/CommonBanner";
import TitleBanner from "@/components/TitleBanner";
import Link from "next/link";

const BLOG_LIST = [
  {
    name: "Lead Generation for Small Agencies: A Proven Path to Success",
    date: new Date(),
    time_to_read: "12 mins",
    written_by: "The Bot",
    slug: "lead-generation-for-small-agencies-a-proven-path-to-success",
    img: "/blog/start up blog.jpg",
  },
  {
    name: "How to Build a Profitable Business in the Modern Era",
    date: new Date(),
    time_to_read: "12 mins",
    written_by: "The Bot",
    slug: "how-to-build-a-profitable-business-in-the-modern-era",
    img: "/blog/b2b business.jpg",
  },
];

const BlogListPage = () => {
  return (
    <>
      <TitleBanner
        title={`The Bot Blog`}
        bgColor="linear-gradient(90deg, #04041e 5%,rgb(35, 35, 89) 24%, #000000 100%)"
        showContactUs={false}
      />
      <div className={``}>
        <div className={`container ${style.blog_page_bg} py-5`}>
          <div className="row g-0 justify-content-start">
            {BLOG_LIST.map((blog, blogIdx) => {
              return (
                <div className="col-md-3 col-sm-12" key={`blog-${blogIdx}`}>
                  <div className={`${style.blog_container}`}>
                    <CustomImage
                      src={blog.img}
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
