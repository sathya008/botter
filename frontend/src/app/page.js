import Banner from "@/components/Banner";
import Clients from "@/components/Clients";
import LogoVideoComponent from "@/components/LogoVideoComponent";
import MarketingSubscriptionCard from "@/components/MarketingSubscriptionCard";
import OurExpertArticle from "@/components/OurExpertArticle";

// const fetchPosts = async () => {
//   const res = await fetch("https://restcountries.com/v3.1/all");
//   const data = await res.json();
//   return data;
// };

// export async function generateMetadata({ params, searchParams }, parent) {
//   const id = params.id;
//   const product = await fetchPosts();
//   return {
//     title: product[0].region,
//     description: product[0].region,
//   };
// }

const HomePage = async () => {
  // const data = await fetchPosts();
  return (
    <>
      <Banner />
      <OurExpertArticle />
      <MarketingSubscriptionCard />
      <LogoVideoComponent />
      <Clients />
    </>
  );
};

export default HomePage;
