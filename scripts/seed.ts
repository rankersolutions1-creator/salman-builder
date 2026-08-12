import "dotenv/config";
import { db } from "../src/db/index";
import {
  admins,
  websiteSettings,
  properties,
  propertyImages,
  testimonials,
  services,
  about,
} from "../src/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

const IMG = {
  hero: "https://images.pexels.com/photos/352882/pexels-photo-352882.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1600",
  house1:
    "https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  house2:
    "https://images.pexels.com/photos/7031604/pexels-photo-7031604.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  house3:
    "https://images.pexels.com/photos/7031412/pexels-photo-7031412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  house4:
    "https://images.pexels.com/photos/7031407/pexels-photo-7031407.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  house5:
    "https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  house6:
    "https://images.pexels.com/photos/19219055/pexels-photo-19219055.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  living1:
    "https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  living2:
    "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  living3:
    "https://images.pexels.com/photos/7045703/pexels-photo-7045703.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  about:
    "https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1000",
  testimonial1:
    "https://images.pexels.com/photos/9271168/pexels-photo-9271168.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200",
  testimonial2:
    "https://images.pexels.com/photos/7752822/pexels-photo-7752822.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200",
  testimonial3:
    "https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200",
};

async function main() {
  console.log("Seeding database...");

  // Clear existing data (FK safe order)
  await db.delete(propertyImages);
  await db.delete(properties);
  await db.delete(testimonials);
  await db.delete(services);
  await db.delete(about);
  await db.delete(websiteSettings);
  await db.delete(admins);

  // Admin
  const passwordHash = await bcrypt.hash("admin123", 10);
  await db.insert(admins).values({
    name: "Salman",
    email: "admin@salmanbuilders.com",
    password: passwordHash,
  });

  // Settings
  const settings: [string, string][] = [
    ["site_name", "Salman Builders"],
    ["company_name", "Salman Builders"],
    ["hero_heading", "Find Your Dream Home"],
    ["hero_description", "Buy • Sell • Build • Invest"],
    ["hero_banner", IMG.hero],
    ["phone", "+92 300 1234567"],
    ["whatsapp", "923001234567"],
    ["email", "info@salmanbuilders.com"],
    ["office_address", "Main Boulevard, Gulberg III, Lahore, Punjab, Pakistan"],
    ["footer_text", "Building dreams, one home at a time. Trusted real estate partner since 2010."],
    ["copyright", "© {year} Salman Builders. All Rights Reserved."],
    ["google_map", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13350.0!2d74.30!3d31.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDMzJzAwLjAiTiA3NMKwMTgnMDAuMCJF!5e0!3m2!1sen!2spk!4v1600000000000"],
    ["facebook", "https://facebook.com/salmanbuilders"],
    ["instagram", "https://instagram.com/salmanbuilders"],
    ["tiktok", "https://tiktok.com/@salmanbuilders"],
    ["youtube", "https://youtube.com/@salmanbuilders"],
    ["seo_title", "Salman Builders | Buy, Sell, Build & Invest in Real Estate"],
    ["seo_description", "Salman Builders offers premium houses, plots and construction services in Lahore, Pakistan."],
    ["seo_keywords", "Salman Builders, real estate, houses, plots, property dealer, construction, Lahore"],
    ["cta_title", "Book Your Dream Home Today"],
    ["cta_description", "Contact Salman Builders now to explore our premium properties and construction services."],
  ];
  await db.insert(websiteSettings).values(settings.map((s) => ({ settingKey: s[0], settingValue: s[1] })));

  // Properties
  const propDefs = [
    {
      name: "5 Marla Modern House",
      slug: "5-marla-modern-house",
      price: "8500000",
      city: "Lahore",
      area: "DHA Phase 5",
      address: "Street 14, Block C, DHA Phase 5, Lahore",
      marla: "5",
      coveredArea: "1950",
      bedrooms: 3,
      bathrooms: 3,
      kitchen: 1,
      garage: 1,
      floors: 2,
      electricity: true,
      gas: true,
      water: true,
      parking: 1,
      description:
        "A beautifully designed 5 marla modern house in the heart of DHA Phase 5. Featuring premium finishes, spacious living areas, a contemporary kitchen, and secure gated community living. Ideal for a growing family looking for comfort and style.",
      featured: true,
      status: "available",
      featuredImage: IMG.house1,
      features: ["Wardrobes Included", "Rooftop", "Modern Kitchen", "Italian Tiles", "CCTV Security"],
      images: [IMG.house1, IMG.living1, IMG.house2],
    },
    {
      name: "10 Marla Luxury Villa",
      slug: "10-marla-luxury-villa",
      price: "16500000",
      city: "Lahore",
      area: "Bahria Town",
      address: "Phase 8, Bahria Town, Lahore",
      marla: "10",
      coveredArea: "3800",
      bedrooms: 5,
      bathrooms: 5,
      kitchen: 2,
      garage: 2,
      floors: 2,
      electricity: true,
      gas: true,
      water: true,
      parking: 2,
      description:
        "A stunning 10 marla luxury villa with spacious rooms, high ceilings, a grand drawing room, and an elegantly designed interior. Located in the prestigious Bahria Town community with world-class amenities.",
      featured: true,
      status: "available",
      featuredImage: IMG.house2,
      features: ["Servant Quarter", "Modern Kitchen", "Landscaped Garden", "Wardrobes", "Lift Pre-Installed"],
      images: [IMG.house2, IMG.living2, IMG.living3],
    },
    {
      name: "1 Kanal Premium House",
      slug: "1-kanal-premium-house",
      price: "32000000",
      city: "Lahore",
      area: "Gulberg III",
      address: "Near Liberty Market, Gulberg III, Lahore",
      marla: "20",
      coveredArea: "8200",
      bedrooms: 7,
      bathrooms: 7,
      kitchen: 2,
      garage: 3,
      floors: 3,
      electricity: true,
      gas: true,
      water: true,
      parking: 3,
      description:
        "An exceptional 1 Kanal premium house in the most sought-after Gulberg III location. Boasting expansive living spaces, a rooftop terrace, modern amenities and unbeatable proximity to shopping and dining.",
      featured: true,
      status: "available",
      featuredImage: IMG.house3,
      features: ["Rooftop Terrace", "Servant Quarter", "Store Rooms", "Modern Kitchen", "Video Doorbell"],
      images: [IMG.house3, IMG.living1, IMG.house5],
    },
    {
      name: "5 Marla Compact Home",
      slug: "5-marla-compact-home",
      price: "7200000",
      city: "Rawalpindi",
      area: "Bahria Town",
      address: "Sector E, Bahria Town, Rawalpindi",
      marla: "5",
      coveredArea: "1800",
      bedrooms: 3,
      bathrooms: 2,
      kitchen: 1,
      garage: 1,
      floors: 2,
      electricity: true,
      gas: true,
      water: true,
      parking: 1,
      description:
        "A smart, affordable 5 marla home perfect for first-time buyers. Well-planned layout, quality construction, and a warm neighborhood. Ready to move in.",
      featured: false,
      status: "available",
      featuredImage: IMG.house4,
      features: ["Wardrobes", "Modern Kitchen", "Solar Ready"],
      images: [IMG.house4, IMG.living2],
    },
    {
      name: "7 Marla Family House",
      slug: "7-marla-family-house",
      price: "12500000",
      city: "Islamabad",
      area: "F-17 Sector",
      address: "Street 7, F-17, Islamabad",
      marla: "7",
      coveredArea: "2650",
      bedrooms: 4,
      bathrooms: 4,
      kitchen: 1,
      garage: 2,
      floors: 2,
      electricity: true,
      gas: true,
      water: true,
      parking: 2,
      description:
        "Spacious 7 marla family house in Islamabad with a bright and airy layout. Features four large bedrooms, a modern kitchen, and a secure private garden. Perfect for comfortable family living.",
      featured: true,
      status: "available",
      featuredImage: IMG.house5,
      features: ["Private Garden", "Italian Tiles", "Modern Kitchen", "Wardrobes"],
      images: [IMG.house5, IMG.living3, IMG.house3],
    },
    {
      name: "10 Marla Sold House",
      slug: "10-marla-sold-house",
      price: "15000000",
      city: "Karachi",
      area: "DHA Phase 6",
      address: "Khayaban-e-Rizwan, DHA Phase 6, Karachi",
      marla: "10",
      coveredArea: "3600",
      bedrooms: 5,
      bathrooms: 5,
      kitchen: 1,
      garage: 2,
      floors: 2,
      electricity: true,
      gas: true,
      water: true,
      parking: 2,
      description:
        "An elegant 10 marla house that has recently been sold. Featuring a classic design with modern amenities in a prime DHA location.",
      featured: false,
      status: "sold",
      featuredImage: IMG.house6,
      features: ["Classic Design", "Wardrobes"],
      images: [IMG.house6, IMG.living1],
    },
    {
      name: "5 Marla Sold House",
      slug: "5-marla-sold-house",
      price: "7900000",
      city: "Lahore",
      area: "Model Town",
      address: "Block D, Model Town, Lahore",
      marla: "5",
      coveredArea: "1900",
      bedrooms: 3,
      bathrooms: 3,
      kitchen: 1,
      garage: 1,
      floors: 2,
      electricity: true,
      gas: true,
      water: true,
      parking: 1,
      description:
        "A charming 5 marla house in Model Town that has been sold. Great investment property with a prime location.",
      featured: false,
      status: "sold",
      featuredImage: IMG.house2,
      features: ["Prime Location"],
      images: [IMG.house2, IMG.living2],
    },
    {
      name: "8 Marla Sold Villa",
      slug: "8-marla-sold-villa",
      price: "13200000",
      city: "Lahore",
      area: "Bahria Town",
      address: "Phase 7, Bahria Town, Lahore",
      marla: "8",
      coveredArea: "3100",
      bedrooms: 4,
      bathrooms: 4,
      kitchen: 1,
      garage: 2,
      floors: 2,
      electricity: true,
      gas: true,
      water: true,
      parking: 2,
      description:
        "A modern 8 marla villa in Bahria Town that has been successfully sold to a happy family.",
      featured: false,
      status: "sold",
      featuredImage: IMG.house3,
      features: ["Wardrobes"],
      images: [IMG.house3, IMG.living3],
    },
  ];

  for (const def of propDefs) {
    const [prop] = await db
      .insert(properties)
      .values({
        name: def.name,
        slug: def.slug,
        price: def.price,
        city: def.city,
        area: def.area,
        address: def.address,
        marla: def.marla,
        coveredArea: def.coveredArea,
        bedrooms: def.bedrooms,
        bathrooms: def.bathrooms,
        kitchen: def.kitchen,
        garage: def.garage,
        floors: def.floors,
        electricity: def.electricity,
        gas: def.gas,
        water: def.water,
        parking: def.parking,
        description: def.description,
        featuredImage: def.featuredImage,
        features: def.features,
        featured: def.featured,
        status: def.status,
      })
      .returning();
    await db.insert(propertyImages).values(
      def.images.map((path, idx) => ({
        propertyId: prop.id,
        path,
        sortOrder: idx,
      }))
    );
  }

  // Testimonials
  await db.insert(testimonials).values([
    {
      name: "Ahmed Raza",
      role: "Home Buyer",
      content:
        "Salman Builders helped me find my dream 10 marla home in DHA. The process was smooth, transparent and professional. Highly recommended!",
      rating: 5,
      image: IMG.testimonial1,
      sortOrder: 1,
    },
    {
      name: "Fatima Khan",
      role: "Investor",
      content:
        "I have invested in three properties through Salman Builders. Their market knowledge and honest advice is second to none.",
      rating: 5,
      image: IMG.testimonial2,
      sortOrder: 2,
    },
    {
      name: "Usman Ali",
      role: "Retired Professional",
      content:
        "From construction to final handover, everything was handled with the highest quality. The house exceeded my expectations.",
      rating: 5,
      image: IMG.testimonial3,
      sortOrder: 3,
    },
  ]);

  // Services
  await db.insert(services).values([
    { title: "Buy & Sell", description: "Find and sell premium properties with expert guidance and the best market prices.", icon: "fa-home", sortOrder: 1 },
    { title: "Property Construction", description: "End-to-end construction services with premium materials and skilled builders.", icon: "fa-helmet-safety", sortOrder: 2 },
    { title: "Investment Consultancy", description: "Smart investment strategies to grow your wealth through profitable real estate.", icon: "fa-chart-line", sortOrder: 3 },
    { title: "Plot & File Services", description: "Secure booking of plots and files across trusted housing societies.", icon: "fa-file-contract", sortOrder: 4 },
    { title: "Property Management", description: "Hands-free management of your rental and resale properties.", icon: "fa-clipboard-check", sortOrder: 5 },
    { title: "Interior Design", description: "Beautiful interiors tailored to your taste for a premium living experience.", icon: "fa-pen-ruler", sortOrder: 6 },
  ]);

  // About
  await db.insert(about).values({
    intro:
      "Salman Builders is a trusted real estate and construction company based in Lahore, serving clients across Pakistan. With over a decade of experience, we help families and investors buy, sell, build and invest in premium properties with complete transparency.",
    mission:
      "To provide honest, reliable and high-quality real estate and construction services that help every client secure their dream home and successful investment.",
    vision:
      "To be Pakistan's most trusted name in real estate and construction, known for integrity, premium quality and lasting relationships.",
    experience: "15+ Years of Excellence",
    services: [
      "House & Villa Sales",
      "Plot & File Booking",
      "Turnkey Construction",
      "Investment Consultancy",
      "Property Valuation",
      "Interior Design",
    ],
    whyChooseUs: [
      "100% Verified Properties",
      "Transparent Dealing",
      "Best Market Prices",
      "On-Time Delivery",
      "Trusted By Hundreds of Families",
      "Verified Legal Documentation",
    ],
    image: IMG.about,
  });

  console.log("Seeding complete.");
}

main().then(() => process.exit(0)).catch((err) => {
  console.error(err);
  process.exit(1);
});
