import snapbuzzThumb from "@/assets/snapbuzz/home-screen.png.asset.json";
import snapbuzzProfile from "@/assets/snapbuzz/profile.png.asset.json";
import snapbuzzPost from "@/assets/snapbuzz/post-1.png.asset.json";
import visionhubThumb from "@/assets/visionhub/dashboard-1.png.asset.json";
import visionhubEmp from "@/assets/visionhub/employees-list.png.asset.json";
import visionhubVac from "@/assets/visionhub/vacancies-list.png.asset.json";
import fastpayThumb from "@/assets/fastpay/home.jpg.asset.json";
import fastpayCards from "@/assets/fastpay/cards.jpg.asset.json";
import fastpayTrans from "@/assets/fastpay/transactions.jpg.asset.json";
import healthcareThumb from "@/assets/healthcare/landing.png.asset.json";
import propeaseThumb from "@/assets/propease/propease-main-page.png.asset.json";
import propeaseListing from "@/assets/propease/listing-1.png.asset.json";
import propeaseDetail from "@/assets/propease/property-detail.png.asset.json";
import ecomThumb from "@/assets/ecom/home.png.asset.json";
import ecomDetail from "@/assets/ecom/detail-product.png.asset.json";
import ecomCart from "@/assets/ecom/cart.png.asset.json";
import realestateThumb from "@/assets/realestate/landing.png.asset.json";
import flavorizeThumb from "@/assets/flavorize/landing.png.asset.json";
import chauferThumb from "@/assets/chaufer/landing.png.asset.json";
import airshipThumb from "@/assets/airship/home.jpg.asset.json";
import airshipErrands from "@/assets/airship/errands.png.asset.json";
import airshipFood from "@/assets/airship/food.png.asset.json";
import luxeHome from "@/assets/luxehaven/04_home.jpg.asset.json";
import luxeRoom from "@/assets/luxehaven/15_room_details.jpg.asset.json";
import luxeProduct from "@/assets/luxehaven/07_product.jpg.asset.json";
import advatekHome from "@/assets/advatek/homepage.jpg.asset.json";
import advatekShowcase from "@/assets/advatek/showcase.jpg.asset.json";
import advatekProduct from "@/assets/advatek/product-e16s.jpg.asset.json";
import orderukHome from "@/assets/orderuk/home-desktop.png.asset.json";
import orderukRestaurant from "@/assets/orderuk/restaurant-detail-page-desktop.png.asset.json";
import orderukOrdering from "@/assets/orderuk/ordering-page.png.asset.json";

export type WorkItem = {
  year: string;
  tags: string[];
  title: string;
  likes: number;
  views: number;
  imgs: string[];
  href?: string;
  internal?: boolean;
  kind: "mobile" | "web";
  bg: string;
};

export const work: WorkItem[] = [
  { year: "2025", tags: ["Web", "Food Delivery"], title: "Order.uk — A Faster Way to Feast", likes: 58, views: 142, imgs: [orderukHome.url, orderukRestaurant.url, orderukOrdering.url], href: "/work/orderuk", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.85 0.18 55), oklch(0.30 0.06 260))" },
  { year: "2025", tags: ["Web", "Pro Lighting"], title: "Advatek — Pro Lighting Brand & Web", likes: 52, views: 134, imgs: [advatekHome.url, advatekShowcase.url, advatekProduct.url], href: "/work/advatek", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.85 0.16 40), oklch(0.70 0.18 250))" },
  { year: "2025", tags: ["Web", "Hospitality"], title: "Luxe Haven — Five-Star Resort Platform", likes: 47, views: 112, imgs: [luxeHome.url, luxeRoom.url, luxeProduct.url], href: "/work/luxehaven", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.92 0.04 85), oklch(0.78 0.08 75))" },
  { year: "2025", tags: ["Mobile", "Case Study"], title: "Snapbuzz — Social Mobile App", likes: 28, views: 64, imgs: [snapbuzzThumb.url, snapbuzzProfile.url, snapbuzzPost.url], href: "/work/snapbuzz", internal: true, kind: "mobile", bg: "linear-gradient(135deg, oklch(0.82 0.14 25), oklch(0.72 0.18 350))" },
  { year: "2025", tags: ["Web", "Case Study"], title: "Vision Hub HR Dashboard", likes: 33, views: 80, imgs: [visionhubThumb.url, visionhubEmp.url, visionhubVac.url], href: "/work/visionhub", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.78 0.12 250), oklch(0.85 0.10 200))" },
  { year: "2025", tags: ["Mobile", "Case Study"], title: "Airship Send — Multi-Service App", likes: 22, views: 25, imgs: [airshipThumb.url, airshipFood.url, airshipErrands.url], href: "/work/airshipsend", internal: true, kind: "mobile", bg: "linear-gradient(135deg, oklch(0.85 0.12 80), oklch(0.78 0.14 40))" },
  { year: "2024", tags: ["Mobile", "Case Study"], title: "FastPay Finance App", likes: 29, views: 71, imgs: [fastpayThumb.url, fastpayCards.url, fastpayTrans.url], href: "/work/fastpay", internal: true, kind: "mobile", bg: "linear-gradient(135deg, oklch(0.80 0.14 145), oklch(0.85 0.10 180))" },
  { year: "2024", tags: ["Web", "Real Estate"], title: "Propease — Property Web App", likes: 41, views: 98, imgs: [propeaseThumb.url, propeaseListing.url, propeaseDetail.url], href: "/work/propease", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.82 0.10 220), oklch(0.88 0.08 260))" },
  { year: "2024", tags: ["Web", "E-commerce"], title: "E-Commerce Storefront", likes: 36, views: 82, imgs: [ecomThumb.url, ecomDetail.url, ecomCart.url], href: "/work/ecom", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.88 0.12 60), oklch(0.82 0.14 30))" },
  { year: "2024", tags: ["Web", "Healthcare"], title: "AB Healthcare — Medical Landing", likes: 33, views: 54, imgs: [healthcareThumb.url], href: "/work/healthcare", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.85 0.10 200), oklch(0.90 0.08 160))" },
  { year: "2024", tags: ["Web", "Food & Lifestyle"], title: "Flavoriz — Culinary Recipe Platform", likes: 26, views: 61, imgs: [flavorizeThumb.url], href: "/work/flavorize", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.86 0.14 70), oklch(0.80 0.16 35))" },
  { year: "2024", tags: ["Web", "Real Estate"], title: "Luxury Real Estate Landing", likes: 38, views: 87, imgs: [realestateThumb.url], href: "/work/realestate", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.75 0.08 60), oklch(0.65 0.06 40))" },
  { year: "2024", tags: ["Web", "Luxury Mobility"], title: "Chaufer — Premium Riyadh Chauffeur", likes: 31, views: 58, imgs: [chauferThumb.url], href: "/work/chaufer", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.30 0.04 240), oklch(0.20 0.03 260))" },
  { year: "2024", tags: ["Web", "F&B"], title: "YUM Catering Landing Page", likes: 24, views: 49, imgs: ["https://mir-s3-cdn-cf.behance.net/projects/404/b81432221716423.Y3JvcCw4MDgsNjMyLDQ2LDA.png"], kind: "web", bg: "linear-gradient(135deg, oklch(0.85 0.12 90), oklch(0.78 0.14 50))" },
  { year: "2024", tags: ["Mobile", "E-commerce"], title: "CEMA Furniture Shopping App", likes: 19, views: 38, imgs: ["https://mir-s3-cdn-cf.behance.net/projects/404/546c80221340847.Y3JvcCw4MDgsNjMyLDAsMA.png"], kind: "mobile", bg: "linear-gradient(135deg, oklch(0.82 0.06 60), oklch(0.75 0.05 40))" },
];
