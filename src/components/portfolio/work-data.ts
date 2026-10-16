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
import auroraLanding from "@/assets/aurora/landing.jpg.asset.json";


/**
 * One card in the Work grid.
 *
 * `tags` is always [industry, platform]; the card shows both, the title, and
 * the single `outcome` sentence. View/like counts live in the realtime stats
 * table and are deliberately not duplicated here.
 */
export type WorkItem = {
  year: string;
  tags: string[];
  title: string;
  outcome: string;
  imgs: string[];
  href?: string;
  internal?: boolean;
  kind: "mobile" | "web";
  bg: string;
};

export const work: WorkItem[] = [
  { year: "2025", tags: ["AI · SaaS", "Web"], title: "Aurora AI — Design Platform Marketing Site", outcome: "A sprawling AI toolset distilled into one focused dark-mode SaaS", imgs: [auroraLanding.url, auroraLanding.url, auroraLanding.url], href: "/work/aurora", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.30 0.10 30), oklch(0.15 0.04 280))" },
  { year: "2025", tags: ["Food Delivery", "Web"], title: "Order.uk — A Faster Way to Feast", outcome: "Five marketplace surfaces brought onto one editorial design system", imgs: [orderukHome.url, orderukRestaurant.url, orderukOrdering.url], href: "/work/orderuk", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.85 0.18 55), oklch(0.30 0.06 260))" },

  { year: "2025", tags: ["Pro Lighting", "Web"], title: "Advatek — Pro Lighting Brand & Web", outcome: "17-screen brand and product site for pro lighting hardware", imgs: [advatekHome.url, advatekShowcase.url, advatekProduct.url], href: "/work/advatek", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.85 0.16 40), oklch(0.70 0.18 250))" },
  { year: "2025", tags: ["Hospitality", "Web"], title: "Luxe Haven — Five-Star Resort Platform", outcome: "11 screens spanning rooms, retail, and checkout", imgs: [luxeHome.url, luxeRoom.url, luxeProduct.url], href: "/work/luxehaven", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.92 0.04 85), oklch(0.78 0.08 75))" },
  { year: "2025", tags: ["Social", "Mobile"], title: "Snapbuzz — Social Mobile App", outcome: "16 screens where stories, chats, and creators share one feed", imgs: [snapbuzzThumb.url, snapbuzzProfile.url, snapbuzzPost.url], href: "/work/snapbuzz", internal: true, kind: "mobile", bg: "linear-gradient(135deg, oklch(0.82 0.14 25), oklch(0.72 0.18 350))" },
  { year: "2025", tags: ["HR Tech", "Web"], title: "Vision Hub HR Dashboard", outcome: "20 screens folding hiring, payroll, and leave into one dashboard", imgs: [visionhubThumb.url, visionhubEmp.url, visionhubVac.url], href: "/work/visionhub", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.78 0.12 250), oklch(0.85 0.10 200))" },
  { year: "2025", tags: ["On-Demand Delivery", "Mobile"], title: "Airship Send — Multi-Service App", outcome: "175+ screens across customer, admin, and rider apps", imgs: [airshipThumb.url, airshipFood.url, airshipErrands.url], href: "/work/airshipsend", internal: true, kind: "mobile", bg: "linear-gradient(135deg, oklch(0.85 0.12 80), oklch(0.78 0.14 40))" },
  { year: "2024", tags: ["Fintech", "Mobile"], title: "FastPay Finance App", outcome: "32 screens for scan-to-pay, transfers, cards, and bill splits", imgs: [fastpayThumb.url, fastpayCards.url, fastpayTrans.url], href: "/work/fastpay", internal: true, kind: "mobile", bg: "linear-gradient(135deg, oklch(0.80 0.14 145), oklch(0.85 0.10 180))" },
  { year: "2024", tags: ["Real Estate", "Web"], title: "Propease — Property Web App", outcome: "70-screen MVP for buyers, renters, owners and agents", imgs: [propeaseThumb.url, propeaseListing.url, propeaseDetail.url], href: "/work/propease", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.82 0.10 220), oklch(0.88 0.08 260))" },
  { year: "2024", tags: ["E-commerce", "Web"], title: "E-Commerce Storefront", outcome: "15 screens and a three-tap cart, discovery to checkout", imgs: [ecomThumb.url, ecomDetail.url, ecomCart.url], href: "/work/ecom", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.88 0.12 60), oklch(0.82 0.14 30))" },
  { year: "2024", tags: ["Healthcare", "Web"], title: "AB Healthcare — Medical Landing", outcome: "A calm patient journey built out of clinical complexity", imgs: [healthcareThumb.url], href: "/work/healthcare", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.85 0.10 200), oklch(0.90 0.08 160))" },
  { year: "2024", tags: ["Food & Lifestyle", "Web"], title: "Flavoriz — Culinary Recipe Platform", outcome: "An editorial food platform built to grow a cooking community", imgs: [flavorizeThumb.url], href: "/work/flavorize", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.86 0.14 70), oklch(0.80 0.16 35))" },
  { year: "2024", tags: ["Real Estate", "Web"], title: "Luxury Real Estate Landing", outcome: "Property cards and editorial rhythm that turn browsing into buying intent", imgs: [realestateThumb.url], href: "/work/realestate", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.75 0.08 60), oklch(0.65 0.06 40))" },
  { year: "2024", tags: ["Luxury Mobility", "Web"], title: "Chaufer — Premium Riyadh Chauffeur", outcome: "A single-scroll landing built to convert travellers and corporate fleets", imgs: [chauferThumb.url], href: "/work/chaufer", internal: true, kind: "web", bg: "linear-gradient(135deg, oklch(0.30 0.04 240), oklch(0.20 0.03 260))" },
];
