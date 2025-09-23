import Footer from "@/components/Footer";
import ContactUs from "@/components/ContactUs";

export async function generateMetadata({ params, searchParams }, parent) {
  return {
    title: "Contact Us | The Bot Agency",
    description:
      "Have questions or need help? Get in touch with The Bot Agency’s team for inquiries, consultations, or support. We're here to help you grow your business.",
    keywords: "Contact The Bot Agency",
  };
}

const ContactUsPage = () => {
  return (
    <div className="contact-page-wrapper">
      {/* Full Page Animated Gradient Background */}
      <div className="bg-animated-fullpage"></div>

      {/* Page Content */}
      <div className="animated-bg">
        {/* Contact Form Component */}
        <ContactUs />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default ContactUsPage;
