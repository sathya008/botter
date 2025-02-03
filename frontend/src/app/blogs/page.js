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
    description:
      "Generating high-quality leads can be challenging, especially for small agencies. The key to success lies in a combination of niche identification, strategic branding, and targeted marketing. Here&apos;s how you can scale your agency and achieve remarkable results, with insights from a real success story....",
  },
  {
    name: "How to Build a Profitable Business in the Modern Era",
    date: new Date(),
    time_to_read: "12 mins",
    written_by: "The Bot",
    slug: "how-to-build-a-profitable-business-in-the-modern-era",
    img: "/blog/b2b business.jpg",
    description:
      "In today&rsquo;s competitive landscape, where customer acquisition costs are soaring, building a profitable business demands a data-driven approach. One of our clients, a small yet ambitious company, onboarded us with the goal of reversing their month-on-month losses and creating a sustainable growth path.......",
  },
];

export async function generateMetadata({ params, searchParams }, parent) {
  const id = params.id;
  // const product = await fetchPosts();
  return {
    title: "Blogs | The Bot Agency",
    description:
      "Explore SEO, branding, automation, LinkedIn outreach, paid advertising, and industry-specific trends to scale your business globally.",
    keywords:
      "B2B marketing blogs, Export business growth strategies blogs, SaaS lead generation insights, Global branding for B2B company blogs",
  };
}

const BlogListPage = () => {
  return (
    <>
      <TitleBanner
        title={`The Bot Blog`}
        bgColor="linear-gradient(90deg, #04041e 5%,rgb(35, 35, 89) 24%, #000000 100%)"
        showContactUs={false}
      />
      <div className={``}>
        <div className={`container  ${style.blog_page_bg} py-5`}>
          <div className="row g-0 justify-content-start flex-wrap">
            {BLOG_LIST.map((blog, blogIdx) => {
              return (
                <div className="" key={`blog-${blogIdx}`}>
                  <div
                    className={`${style.blog_container} d-flex flex-wrap fadeIn`}
                  >
                    <CustomImage
                      src={blog.img}
                      imgClass={style.blog_img}
                      wrapperClss={style.img_wrapper}
                    />
                    <div
                      className={`px-3 d-flex align-items-center ${style.blog_short_desc}`}
                    >
                      <div>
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
                        <div
                          dangerouslySetInnerHTML={{
                            __html: blog.description,
                          }}
                        ></div>
                        <Link href={`/blogs/${blog.slug}`}>
                          <span href="#"> Read more</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="border-bottom border-2 py-1"></div>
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
