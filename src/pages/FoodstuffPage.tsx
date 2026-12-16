import { BusinessPage, type BusinessPageConfig } from "../components/BusinessPage";
import dryGoods from "../assets/foodstuff/dry-goods.png";
import factorySupply from "../assets/foodstuff/factory-supply.png";
import freshFoods from "../assets/foodstuff/fresh-foods.png";
import nutsPulses from "../assets/foodstuff/nuts-pulses.png";
import processing from "../assets/foodstuff/processing.png";
import pulsesSacks from "../assets/foodstuff/pulses-sacks.png";
import spicesBowls from "../assets/foodstuff/spices-bowls.png";
import wholeSpices from "../assets/foodstuff/whole-spices.png";

const config: BusinessPageConfig = {
  kind: "food",
  companyLabel: "Foodstuff Company",
  eyebrow: "Conceptive Foodstuff Trading · Doha, Qatar",
  title: "Reliable sourcing.",
  titleAccent: "Responsible supply.",
  intro:
    "Foodstuff sourcing and supply coordinated around your specifications, quantities and delivery requirements.",
  heroImage: dryGoods,
  heroAlt: "Assortment of packaged food staples, grains, pulses, pasta and cooking oil",
  promise: "Quality products. Dependable coordination.",
  featureImage: factorySupply,
  featureAlt: "Food ingredients and fresh produce in front of a modern food processing facility",
  overviewTitle: "Strong supply relationships.",
  overviewAccent: "Built around your business.",
  overview: [
    "Conceptive Trading and Contracting WLL is a Qatar-based business presenting foodstuff trading and supply as part of its commercial activities.",
    "We support corporate buyers, retailers, restaurants, catering operators and other business customers through clear communication, responsible sourcing and service-focused coordination.",
  ],
  values: [
    { title: "Reliability", text: "Agreed requirements and clear communication." },
    { title: "Integrity", text: "Honest dealings and professional conduct." },
    { title: "Quality awareness", text: "Careful attention to specifications and handling." },
    { title: "Customer focus", text: "Responsive support built around your needs." },
  ],
  servicesTitle: "Food products for every operation.",
  servicesIntro:
    "Product categories can be tailored to customer demand, supplier availability and applicable approvals.",
  services: [
    {
      title: "Dry & packaged foods",
      text: "Rice, flour, sugar, pulses, pasta, canned goods, spices and everyday cooking essentials.",
    },
    {
      title: "Fresh produce",
      text: "Fresh fruits, vegetables and herbs sourced around customer specifications.",
    },
    {
      title: "Chilled & frozen foods",
      text: "Frozen vegetables, meat, poultry, seafood and other temperature-controlled products.",
    },
    {
      title: "Dairy & beverages",
      text: "Milk products, cheese, juices, water and non-alcoholic beverages.",
    },
    {
      title: "Foodservice supplies",
      text: "Bulk ingredients and commonly used products for restaurants and catering operations.",
    },
  ],
  audiencesTitle: "Who we serve",
  audiences: [
    "Supermarkets",
    "Grocery retailers",
    "Restaurants & cafés",
    "Hotels",
    "Catering companies",
    "Foodservice operators",
    "Wholesalers",
    "Corporate buyers",
  ],
  gallery: [
    { src: spicesBowls, alt: "Bowls of colorful ground spices and seasonings", label: "Spices & seasonings" },
    { src: wholeSpices, alt: "Whole spices arranged in bowls and wooden spoons", label: "Whole spices" },
    { src: freshFoods, alt: "Fresh meat, fish, dairy, eggs, vegetables and grains", label: "Fresh & chilled foods" },
    { src: pulsesSacks, alt: "A range of grains, beans, nuts and dried fruit in sacks", label: "Grains & pulses" },
    { src: nutsPulses, alt: "Different beans and pulses in natural sacks", label: "Bulk ingredients" },
    { src: processing, alt: "Food processing team working in a clean production facility", label: "Processing coordination" },
  ],
  processTitle: "Supply made straightforward.",
  process: [
    {
      title: "Sourcing & procurement",
      text: "Identify suitable products and suppliers around your specifications and target requirements.",
    },
    {
      title: "Wholesale supply",
      text: "Coordinate quotations and orders for bulk, recurring or customer-specific requirements.",
    },
    {
      title: "Delivery coordination",
      text: "Plan dispatch and delivery arrangements with customers and logistics partners.",
    },
    {
      title: "Documentation support",
      text: "Provide available product, quotation, invoice and delivery documentation.",
    },
  ],
  complianceTitle: "Quality, food safety and compliance.",
  compliance:
    "We recognize the importance of food safety, traceability and regulatory compliance. Where relevant, products are coordinated with appropriate invoices, certificates, expiry or production details, and storage or transport information. Activities are subject to applicable laws and requirements in the State of Qatar.",
  why: [
    "Responsive enquiry and order coordination",
    "Flexible support for product specifications",
    "Professional communication and transparent quotations",
    "Long-term supplier and customer relationships",
  ],
};

export function FoodstuffPage() {
  return <BusinessPage config={config} />;
}
