import styles from "./styles.module.css";
import CustomImage from "@/components/custom/Image";

const getBlogDetailData = async (slug) => {
  try {
    console.log('Fetching blog with slug:', slug); // Debug
    
    // If slug is null or undefined, try to find by title or return error
    if (!slug) {
      throw new Error('Slug is required');
    }

    const data = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blogs/${slug}/?access_key=${process.env.NEXT_PUBLIC_CLIENT_ID}`,
      { 
        cache: "no-store",
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        }
      }
    );
    
    console.log('Response status:', data.status); // Debug
    
    if (!data.ok) {
      // If 404, try alternative lookup methods
      if (data.status === 404) {
        console.log('Blog not found by slug, trying alternative methods...');
        
        // Method 1: Try to get all blogs and find by title match
        const allBlogsResponse = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blogs/?access_key=${process.env.NEXT_PUBLIC_CLIENT_ID}`,
          { cache: "no-store" }
        );
        
        if (allBlogsResponse.ok) {
          const allBlogs = await allBlogsResponse.json();
          // Find blog by slug or title match
          const foundBlog = allBlogs.results.find(blog => 
            blog.slug === slug || 
            blog.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug
          );
          
          if (foundBlog) {
            console.log('Blog found via alternative method:', foundBlog.title);
            return { success: true, data: foundBlog };
          }
        }
      }
      throw new Error('Blog not found');
    }

    const blogData = await data.json();
    console.log('Blog data received:', blogData.title); // Debug
    return { success: true, data: blogData };
  } catch (error) {
    console.error('Error fetching blog:', error.message);
    return { success: false, error: error.message };
  }
};

export async function generateMetadata({ params }) {
  try {
    const { slug } = await params;
    
    if (!slug) {
      return {
        title: "Blog Not Found | The Bot Agency",
        description: "The requested blog post was not found",
      };
    }

    const res = await getBlogDetailData(slug);
    
    if (res?.success) {
      return {
        title: `${res.data.title} | The Bot Agency`,
        description: res.data.description?.replace(/<[^>]+>/g, '').slice(0, 160) || 'Read our latest blog post',
        keywords: res.data.keywords || 'The Bot Agency, Blog, Digital Marketing',
      };
    }
  } catch (error) {
    console.error('Error generating metadata:', error);
  }
  
  return {
    title: "Blog Not Found | The Bot Agency",
    description: "The requested blog post was not found",
  };
}

// Sanitize HTML function
const sanitizeHtml = (html) => {
  if (!html) return '';
  return html
    .replace(/<html[^>]*>/gi, '')
    .replace(/<\/html>/gi, '')
    .replace(/<body[^>]*>/gi, '')
    .replace(/<\/body>/gi, '')
    .replace(/<head[^>]*>.*?<\/head>/gis, '')
    .replace(/<!DOCTYPE[^>]*>/gi, '');
};

const BlogDetailsPage = async ({ params }) => {
  const { slug } = await params;
  const res = await getBlogDetailData(slug);

  // Handle the case where slug might be null or blog not found
  if (!res?.success) {
    return (
      <div className="container mt-5 bg-white">
        <div className={`${styles.blog_page_bg} p-5 text-center`}>
          <h2 className="fw-bold fs-1">Blog Not Found</h2>
          <p className="fs-5">The blog post you're looking for doesn't exist or may have been moved.</p>
          <a href="/blogs" className="btn btn-primary">Back to Blogs</a>
        </div>
      </div>
    );
  }

  // Handle image URL
  let imageUrl = '/default-blog-image.jpg';
  if (res.data.image) {
    imageUrl = res.data.image.includes("http") 
      ? res.data.image 
      : `${process.env.NEXT_PUBLIC_API_BASE_URL}${res.data.image}`;
  }

  return (
    <div className="container mt-5 bg-white">
      <div className={`${styles.blog_page_bg} p-5`}>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/blogs">Blogs</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {res.data.title}
            </li>
          </ol>
        </nav>

        <div className={styles.blog_page_wrapper}>
          <CustomImage
            src={imageUrl}
            className={styles.blog_image}
            alt={res.data.title}
            fallbackSrc="/default-blog-image.jpg"
          />
        </div>

        <h1 className="py-4 text-uppercase fw-bold bg-white text-center fadeIn text-capitalize">
          {res.data.title}
        </h1>

        {/* Blog Meta Info */}
        <div className="d-flex justify-content-between align-items-center mb-4 text-muted">
          <span>{new Date(res.data.date).toLocaleDateString()}</span>
          {res.data.time_to_read && <span>{res.data.time_to_read}</span>}
        </div>

        {/* Blog Description */}
        {res.data.description && (
          <div className="alert alert-info mb-4">
            <strong>Summary:</strong> {res.data.description.replace(/<[^>]+>/g, '')}
          </div>
        )}

        {/* Blog Content */}
        <div
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(res.data.content) }}
          className="fadeIn blog-content"
        />
      </div>
    </div>
  );
};

export default BlogDetailsPage;