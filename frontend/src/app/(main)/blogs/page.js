import CustomImage from "@/components/custom/Image";
import style from "./style.module.css";
import TitleBanner from "@/components/TitleBanner";
import Link from "next/link";

export async function generateMetadata() {
  return {
    title: "Blogs | The Bot Agency",
    description:
      "Explore SEO, branding, automation, LinkedIn outreach, paid advertising, and industry-specific trends to scale your business globally.",
    keywords:
      "B2B marketing blogs, Export business growth strategies blogs, SaaS lead generation insights, Global branding for B2B company blogs",
  };
}

const BlogListPage = async () => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blogs/?access_key=${process.env.NEXT_PUBLIC_CLIENT_ID}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch blogs");
    }

    const blogsData = await res.json();

    return (
      <>
        <TitleBanner
          title="The Bot Blog"
          bgColor="linear-gradient(90deg, #04041e 5%, rgb(35, 35, 89) 24%, #000000 100%)"
          showContactUs={false}
        />

        <section className={`container ${style.blog_page_bg} py-5`}>
          <div className="row g-5">
            {blogsData?.results?.map((blog, blogIdx) => {
              const imageUrl = blog.image?.includes("http")
                ? blog.image
                : `${process.env.NEXT_PUBLIC_API_BASE_URL}${blog.image}`;

              // Add zig-zag class manually
              const containerClass = `${style.blog_container} shadow-sm ${
                blogIdx % 2 === 0 ? style.blog_left : style.blog_right
              }`;

              return (
                <div className="col-12" key={`blog-${blogIdx}`}>
                  <div className={containerClass}>
                    {/* Blog Image */}
                    <div className={style.img_wrapper}>
                      <CustomImage
                        src={imageUrl}
                        imgClass={style.blog_img}
                        wrapperClss=""
                        alt={blog.title}
                      />
                    </div>

                    {/* Blog Content */}
                    <div className={style.blog_content}>
                      <div className={`${style.blog_item__info} pb-2`}>
                        <span className="pe-2">
                          {new Date(blog?.date).toLocaleDateString()}
                        </span>
                        <span>
                          <i
                            className={`fa fa-circle ${style.dot_icon} pe-2`}
                            aria-hidden="true"
                          ></i>
                          {blog.time_to_read}
                        </span>
                      </div>

                      <h3 className={`${style.blog_title} text-capitalize`}>
                        <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                      </h3>

                      <p className={style.blog_short_desc}>
                        {blog.description?.replace(/<[^>]+>/g, "").slice(0, 120)}
                        ...
                      </p>

                      <Link
                        href={`/blogs/${blog.slug}`}
                        className={style.read_more}
                      >
                        Read more →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </>
    );
  } catch (err) {
    console.error("Error fetching blogs:", err);
    return <p className="text-center py-5">No blogs available.</p>;
  }
};

export default BlogListPage;
