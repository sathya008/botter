import CustomImage from "@/components/custom/Image";
import style from "./style.module.css";
import TitleBanner from "@/components/TitleBanner";
import Link from "next/link";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata() {
  return {
    title: "Blogs | The Bot Agency",
    description: "Explore SEO, branding, automation, LinkedIn outreach, paid advertising, and industry-specific trends to scale your business globally.",
    keywords: "B2B marketing blogs, Export business growth strategies blogs, SaaS lead generation insights, Global branding for B2B company blogs",
  };
}

const BlogListPage = async () => {
  try {
    // Add timestamp to prevent caching
    const timestamp = Date.now();
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blogs/?access_key=${process.env.NEXT_PUBLIC_CLIENT_ID}&timestamp=${timestamp}`,
      { 
        cache: "no-store",
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
        }
      }
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch blogs: ${res.status} ${res.statusText}`);
    }

    const blogsData = await res.json();
    
    console.log('API Response received. Total blogs:', blogsData?.results?.length);
    console.log('First blog:', blogsData?.results?.[0]?.title); // Debug log
    
    // Sort blogs by date descending (newest first)
    const sortedBlogs = blogsData?.results?.sort((a, b) => 
      new Date(b.date) - new Date(a.date)
    ) || [];

    // Filter out blogs with missing critical data
    const validBlogs = sortedBlogs.filter(blog => {
      const isValid = blog && blog.title && blog.date;
      if (!isValid) {
        console.log('Filtered out invalid blog:', blog);
      }
      return isValid;
    });

    console.log('Valid blogs after filtering:', validBlogs.length);

    if (validBlogs.length === 0) {
      return (
        <>
          <TitleBanner
            title="The Bot Blog"
            bgColor="linear-gradient(90deg, #04041e 5%, rgb(35, 35, 89) 24%, #000000 100%)"
            showContactUs={false}
          />
          <section className={`container ${style.blog_page_bg} py-5`}>
            <div className="text-center py-5">
              <p>No blogs available at the moment.</p>
            </div>
          </section>
        </>
      );
    }

    return (
      <>
        <TitleBanner
          title="The Bot Blog"
          bgColor="linear-gradient(90deg, #04041e 5%, rgb(35, 35, 89) 24%, #000000 100%)"
          showContactUs={false}
        />

        <section className={`container ${style.blog_page_bg} py-5`}>
          <div className="row g-5">
            {validBlogs.map((blog, blogIdx) => {
              // Debug each blog
              console.log(`Rendering blog ${blogIdx}:`, blog.title, 'Slug:', blog.slug);
              
              // Safely handle image URL - provide fallback for null images
              let imageUrl = '/default-blog-image.jpg'; // fallback image
              
              if (blog.image) {
                if (blog.image.includes("http")) {
                  imageUrl = blog.image;
                } else if (blog.image.startsWith('/')) {
                  imageUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}${blog.image}`;
                } else {
                  imageUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${blog.image}`;
                }
              }

              // Safely handle slug - generate from title if slug is null
              let blogSlug = blog.slug;
              if (!blogSlug && blog.title) {
                // Generate a simple slug from title as fallback
                blogSlug = blog.title
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)+/g, '');
              }

              // Safely handle date
              let displayDate = 'Unknown date';
              try {
                if (blog.date) {
                  displayDate = new Date(blog.date).toLocaleDateString();
                }
              } catch (error) {
                console.warn('Invalid date format for blog:', blog.title);
              }

              // Add zig-zag class manually
              const containerClass = `${style.blog_container} shadow-sm ${
                blogIdx % 2 === 0 ? style.blog_left : style.blog_right
              }`;

              return (
                <div className="col-12" key={`blog-${blog.id || blogIdx}`}>
                  <div className={containerClass}>
                    {/* Blog Image */}
                    <div className={style.img_wrapper}>
                      <CustomImage
                        src={imageUrl}
                        imgClass={style.blog_img}
                        wrapperClss=""
                        alt={blog.title || 'Blog image'}
                        fallbackSrc="/default-blog-image.jpg"
                      />
                    </div>

                    {/* Blog Content */}
                    <div className={style.blog_content}>
                      <div className={`${style.blog_item__info} pb-2`}>
                        <span className="pe-2">
                          {displayDate}
                        </span>
                        {blog.time_to_read && (
                          <span>
                            <i
                              className={`fa fa-circle ${style.dot_icon} pe-2`}
                              aria-hidden="true"
                            ></i>
                            {blog.time_to_read}
                          </span>
                        )}
                      </div>

                      <h3 className={`${style.blog_title} text-capitalize`}>
                        <Link href={`/blogs/${blogSlug}`}>
                          {blog.title || 'Untitled Blog'}
                        </Link>
                      </h3>

                      <p className={style.blog_short_desc}>
                        {blog.description 
                          ? blog.description.replace(/<[^>]+>/g, "").slice(0, 120) + '...'
                          : 'No description available.'
                        }
                      </p>

                      <Link
                        href={`/blogs/${blogSlug}`}
                        className={style.read_more}
                        prefetch={false}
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
    return (
      <>
        <TitleBanner
          title="The Bot Blog"
          bgColor="linear-gradient(90deg, #04041e 5%, rgb(35, 35, 89) 24%, #000000 100%)"
          showContactUs={false}
        />
        <section className={`container ${style.blog_page_bg} py-5`}>
          <div className="text-center py-5">
            <p>Unable to load blogs. Please try again later.</p>
          </div>
        </section>
      </>
    );
  }
};



export default BlogListPage;