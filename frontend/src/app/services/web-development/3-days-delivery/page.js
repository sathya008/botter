import CustomImage from "@/components/custom/Image";
import styles from "./style.module.css";
import CommonContainer from "@/components/custom/CommonContainer";
import BookYourConsultation from "@/components/custom/BookYourConsultation";
import ClientTestimonial from "@/components/ClientTestimonial";
import FaQ from "@/components/Services/FAQ";

const FAQ_DATA = [
  {
    question: "Can a website really be ready in just 3 days?",
    ans: "Yes! Once your content is submitted and the framework is approved, your fully functional 5-page website will be live in just 3 working days. We’ve delivered quick turnarounds for brands like Greenheap Foods, CashbackFarms, Step Digitals, and more.",
  },
  {
    question: "What’s included in the 5-page structure?",
    ans: "Your website will have the following pages. Home, About Us, Services, Testimonials / Our Process, Contact Us",
  },
  {
    question: "What do I need to provide to get started?",
    ans: (
      <div>
        You`ll need to share
        <ul>
          <li>Company logo and brand colors (if any)</li>
          <li>Page-wise content (text + images)</li>
          <li>Product or service details</li>
          <li>Social media handles</li>
          <li>WhatsApp number & contact info</li>
        </ul>
      </div>
    ),
  },
  {
    question: "Is the website mobile-friendly and SEO-optimized?",
    ans: "Absolutely. We build mobile-first websites using React & Next.js with basic on-page SEO, optimized images, fast load speed, and responsive layout.",
  },
  {
    question: "Will I get access to add blogs later?",
    ans: "Yes, absolutely. Your website will come with an easy-to-use admin panel where you can add, edit, or delete blog posts anytime. This helps keep your website active and improves SEO over time. No technical skills required!",
  },
  {
    question: `What if I want to add more sections in the future? Will I get support?`,
    ans: `Yes, we provide lifelong support for our clients. If you wish to add new sections or features in the future, our team is just a message away. Whether it's a new service, a gallery, or any dynamic section – we’ll help you expand your site as your business grows.`,
  },
  {
    question: `How much does it cost?`,
    ans: (
      <div>
        The total cost is ₹10,000 + GST + local taxes (as per Indian taxation
        norms).This includes:
        <ul>
          <li>5-page custom website</li>
          <li>Admin panel access</li>
          <li>WhatsApp & social media integration</li>
          <li>Basic One time SEO profiling</li>
          <li>Post-launch support for 7 days</li>
        </ul>
      </div>
    ),
  },
  {
    question: `What if I need extra pages or features?`,
    ans: `Additional pages, custom features (like payment gateway, e-commerce), or language options can be added at an extra cost. We’ll quote transparently based on your need.`,
  },
  {
    question: `Do you offer post-launch support?`,
    ans: `Yes. We offer 7 days free support post-launch for any fixes or basic assistance. Ongoing maintenance packages are available on request.`,
  },
  {
    question: `How do I make payment and start?`,
    ans: `You’ll receive a payment link after confirming. Once paid, we’ll send you a content checklist form to begin. Day 1 starts after we receive full content.`,
  },
];

const CLIENT_TESTIMONIAL = [
  {
    content:
      "We needed a website that reflected our organic promise, and The Bot Agency delivered it in just 3 days! The process was simple, smooth, and the result was impressive. Our customers now trust us more seeing our online presence.",
    name: "Greenheap Foods",
  },
  {
    content:
      "We were unsure if a website could be done so quickly—but Bot Agency surprised us! From content sharing to final launch, everything was professionally managed. We recommend them to every agro startup looking to go digital fast.",
    name: "CashbackFarms",
  },
  {
    content:
      "Our products are technical and needed precise structuring. The team at The Bot Agency understood it all and built a clean, fast-loading website that our customers love. Delivered in just 3 days!",
    name: "Rajog Ground Screw",
  },
  {
    content: `Being a digital media company ourselves, we were very particular about design and branding. The Bot Agency exceeded our expectations with a sleek site that launched in record time.`,
    name: `Creative Head, Step Digitals`,
  },
  {
    content: `Speed without compromising on quality—that's what The Bot Agency gave us. Their 3-day delivery commitment is real and the post-launch support was also prompt and valuable.`,
    name: `Step Productions`,
  },
];

export async function generateMetadata({ params, searchParams }, parent) {
  const id = params.id;
  // const product = await fetchPosts();
  return {
    title: "Build Website in 3 Days | The Bot Agency",
    description:
      "At The Bot Agency, we specialize in website development that not only look stunning but also drive traffic, generate leads, and enhance business growth",
    keywords: "Website, 3 Days, Build",
  };
}

const ThreeDaysWebsiteDelivery = () => {
  return (
    <>
      <div
        className={`${styles.website_dev_bg_wrapper} ${styles.website_dev_page_planet}`}
      >
        <div style={{ background: "linear-gradient(360deg, #1d2a63, #0000);" }}>
          <div className="container">
            <div
              id="carouselExampleInterval"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active" data-bs-interval="100">
                  <div className="row">
                    <div className="col-md-6 text-white d-flex align-items-center p-4 fadeIn">
                      <div>
                        <h2 className="fs-bolder ">
                          Get Your Website LIVE in Just 3 Days — For ₹10,000
                          Only!
                        </h2>
                        <h6>
                          Attention MSMEs, Professionals & Local Business Owners
                          – Your Digital Presence Starts Here!
                        </h6>
                      </div>
                    </div>
                    <div className="col-md-6 bg-transparent p-4 fadeIn">
                      <CustomImage
                        src={`/3-days-website/6495319.jpg`}
                        wrapperClss="d-block w-100"
                        imgClass={`rounded ${styles.website_dev_banner_img}`}
                        alt="Three Days Deliver Banner"
                      />
                    </div>
                  </div>
                  <div className="row justify-content-center d-flex py-4">
                    <div className="col-md-8 text-center text-white fadeIn">
                      <h4 className="fw-lighter m-auto">
                        Great! Based on the diverse audience you’re targeting —
                        from
                        <b> MSMEs </b> to{" "}
                        <b>lawyers and local business owners</b> — here’s a
                        revised landing page copy tailored to appeal directly to
                        them:
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`${styles.why_now_section_bg} rounded`}>
              <div className={`row  rounded mt-4 d-flex align-items-center`}>
                <div
                  className="col-md-8 text-center text-white fadeIn"
                  style={{ padding: "4.56rem" }}
                >
                  <div className="fw-bold fs-2">Why Now ?</div>
                  <div>
                    In today’s digital-first world, your website is your
                    business card. Customers are searching for you online. If
                    they don’t find you — they find someone else. Whether you’re
                    a lawyer or a local manufacturer, your digital visibility is
                    what makes you trustworthy.
                  </div>
                </div>
                <div className="col-md-4 fadeIn">
                  <CustomImage
                    src={`/3-days-website/why-now.png`}
                    wrapperClss="d-block w-100"
                    imgClass={`rounded`}
                    alt="The Bot Why Now"
                  />
                </div>
                <hr></hr>
                <div className="col-md-12 text-white text-center pb-5 fadeIn">
                  <div className="fs-2 fw-bolder pb-2">Perfect For</div>
                  <div className="d-flex justify-content-center align-items-center flex-wrap gap-2 fs-5">
                    <div>Manufacturers & Exporters</div>{" "}
                    <div className="vr"></div>
                    <div>MSMEs & SMEs</div> <div className="vr"></div>
                    <div>Lawyers, Auditors, Company Secretaries</div>{" "}
                    <div className="vr"></div>
                    <div>Cafes, Restaurants, Salons & Gyms</div>{" "}
                    <div className="vr"></div>
                    <div>Pet Shops & Boutiques</div> <div className="vr"></div>
                    <div>Coaches, Consultants & Freelancers</div>
                  </div>
                </div>
                <hr></hr>

                <div className="col-md-4">
                  <CustomImage
                    src={`/3-days-website/why-choose-us.png`}
                    wrapperClss="d-block w-100"
                    imgClass={`rounded`}
                    alt="The Bot Why Now"
                  />
                </div>
                <div
                  className="col-md-8 text-center text-white fs-3 fadeIn"
                  style={{ padding: "4.56rem" }}
                >
                  <div className="fw-bold fs-2"> </div>
                  <div>
                    We understand small businesses. We’ve built over 100+
                    websites for companies like yours — and we keep it simple,
                    affordable, and powerful.
                  </div>
                </div>

                <hr></hr>
                <div className="col-md-12 text-white text-center pb-5 fadeIn">
                  <div className="fs-2 fw-bolder pb-2">
                    Our Process is Simple & Efficient
                  </div>
                  <div className="d-flex justify-content-center align-items-center flex-wrap gap-2 fs-5">
                    <div>1. Make Payment (₹10,000)</div>{" "}
                    <div className="vr"></div>
                    <div>2. Share Content (We’ll guide you)</div>{" "}
                    <div className="vr"></div>
                    <div>3. Approve Framework</div> <div className="vr"></div>
                    <div>4. Go Live in 3 Days</div>{" "}
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 bg-transparent p-4">
                <CustomImage
                  src={`/3-days-website/6495319.jpg`}
                  wrapperClss="d-block w-100"
                  imgClass={`rounded ${styles.website_dev_banner_img}`}
                  alt="Three Days Deliver Banner"
                />
              </div>
              <div className="col-md-6 text-white d-flex align-items-center p-4 fadeIn">
                <div>
                  <h2 className="fs-bolder">What’s Included </h2>
                  <div>
                    <ul className="fs-5">
                      <li>
                        Professionally Designed Website (Responsive & Fast)
                      </li>
                      <li>SEO-Optimised with Keywords</li>
                      <li>Admin Panel – Update Your Blog & Content Easily</li>
                      <li>WhatsApp Chat Button – Get Instant Leads</li>
                      <li>Contact Form with Auto Email Response</li>
                      <li>Linked to Social Media Pages</li>
                      <li>Secure Hosting Guidance & Launch Support</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="py-4">
          <BookYourConsultation
            name="Limited-Time Offer: ₹10,000 Only"
            description={`No hidden charges. Just your brand — online, fast, and effective.`}
          />
        </div>
        <div className="py-4">
          <ClientTestimonial data={CLIENT_TESTIMONIAL} />
        </div>
        <div className="py-4">
          <FaQ data={FAQ_DATA} />
        </div>
      </div>
    </>
  );
};

export default ThreeDaysWebsiteDelivery;
