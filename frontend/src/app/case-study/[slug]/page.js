const BlogDetails = {
  "turning-challenges-into-opportunities-rajog-groundscrews-international-growth-story":
    {
      img: "/blog/start up blog.jpg",
      title:
        "Turning Challenges into Opportunities: Rajog GroundScrew’s International Growth Story",
      content: `<style type="text/css">
    p.p1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        text-align: justify;
        font: 12.0px Helvetica;
        color: #000000
    }

    p.p2 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        text-align: justify;
        font: 12.0px Helvetica;
        min-height: 14.0px
    }
</style>
<style type="text/css">
    p.p1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    li.li1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    span.s1 {
        font: 10.0px Symbol
    }

    ol.ol1 {
        list-style-type: decimal
    }

    ul.ul1 {
        list-style-type: disc
    }
</style>
<style type="text/css">
    p.p1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    li.li1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    span.s1 {
        font: 10.0px Symbol
    }

    ol.ol1 {
        list-style-type: decimal
    }

    ul.ul1 {
        list-style-type: disc
    }
</style>
<style type="text/css">
    p.p1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    li.li1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    span.s1 {
        font: 10.0px Symbol
    }

    ol.ol1 {
        list-style-type: decimal
    }

    ul.ul1 {
        list-style-type: disc
    }
</style>
<style type="text/css">
    p.p1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    li.li1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    span.s1 {
        font: 10.0px Symbol
    }

    ol.ol1 {
        list-style-type: decimal
    }

    ul.ul1 {
        list-style-type: disc
    }
</style>
<style type="text/css">
    p.p1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    li.li1 {
        margin: 0.0px 0.0px 8.0px 0.0px;
        font: 12.0px Helvetica;
        color: #000000
    }

    span.s1 {
        font: 10.0px Symbol
    }

    ol.ol1 {
        list-style-type: decimal
    }

    ul.ul1 {
        list-style-type: disc
    }
</style>
<p><strong>Client Overview:</strong><br>Rajog GroundScrew approached us with a unique product that was relatively new in the Indian market. Given the niche nature of their offering and the lack of significant demand domestically, they faced challenges in generating leads and revenue.</p>
<p><strong>Challenge:</strong><br>The Indian market wasn&rsquo;t ready to embrace this innovative product, and the limited demand meant that conventional lead generation strategies wouldn&rsquo;t yield desired results. Rajog GroundScrew needed a fresh perspective and a foolproof strategy to scale their business.</p>
<p><strong>Our Solution:</strong><br>We identified an untapped opportunity in the <strong>international market</strong> where demand for ground screw products was significantly higher. Instead of targeting Indian customers, we repositioned their business to cater to international clients.</p>
<p>Our process included:</p>
<ol>
    <li><strong>Website Development:</strong> We designed and developed a high-performing website to showcase their products.</li>
    <li><strong>SEO Optimization:</strong> We implemented robust SEO practices, including proper keyword research, on-page optimization, and technical SEO enhancements to ensure strong visibility in international markets.</li>
    <li><strong>Link Building:</strong> We created high-quality backlinks to strengthen their website authority and positioning on search engines.</li>
    <li><strong>Strategic Content Placement:</strong> Product descriptions and visuals were crafted to appeal to the global audience and drive engagement.</li>
</ol>
<p><strong>Results:</strong></p>
<ul>
    <li><strong>Revenue Impact:</strong> Within just six months of onboarding, Rajog GroundScrew generated an impressive revenue of ₹4 crore.</li>
    <li><strong>Lead Generation:</strong> By the third month, high-quality leads from international markets started flowing consistently.</li>
    <li><strong>Market Positioning:</strong> The website ranked higher for competitive keywords, solidifying their positioning in the global market.</li>
</ul>
<p><strong>Key Takeaways:</strong><br>This case study highlights the power of shifting focus and leveraging SEO to access untapped markets. With the right strategy, even a product with limited local demand can thrive on a global scale.</p>`,
    },
};

import styles from "./styles.module.css";
import CustomImage from "@/components/custom/Image";

const getBlogDetailData = async (slug) => {
  let data = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blogs/${slug}`
  );
  let blogsData = await data.json();
  return blogsData;
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  let res = await getBlogDetailData(slug);
  if (res?.success) {
    return {
      title: `${res?.data.title} | The Bot Agenc`,
      description: `${res?.data.description}`,
      keywords: `${res?.data?.keywords}`,
      tags: `${res?.data?.tags}`,
    };
  } else {
    return {
      title: `Not Found | The Bot Agency`,
      description: `Not Found`,
      keywords: `The Bot Agency`,
    };
  }
}

const CaseStudyDetails = async ({ params }) => {
  const { slug } = await params;
  let res = await getBlogDetailData(slug);

  return (
    <>
      <div className="container mt-5">
        <div className={`${styles.blog_page_bg} p-5`}>
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
              <li class="breadcrumb-item ">
                <a href="/case-study">Case Study</a>
              </li>
              <li class="breadcrumb-item active" aria-current="page">
                {slug}
              </li>
            </ol>
          </nav>
          {res?.success ? (
            <>
              <div className={styles.blog_page_wrapper}>
                <CustomImage src={res.data.image} />
              </div>
              <h1 className="py-4 text-uppercase fw-bold text-center fadeIn text-capitalize">
                {res.data.title}
              </h1>
              <div
                dangerouslySetInnerHTML={{
                  __html: res.data.content,
                }}
                className="fadeIn"
              ></div>
            </>
          ) : (
            <div className="text-center py-3 fw-bold fs-2">Not Found</div>
          )}
        </div>
      </div>
    </>
  );
};

export default CaseStudyDetails;
