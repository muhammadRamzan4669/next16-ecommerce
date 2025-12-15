import { drizzle } from "drizzle-orm/neon-http";
import { categories, products } from "./schema";
import "dotenv/config";

if (!process.env.DATABASE_URL)
  throw new Error("DATABASE_URL environment variable is not set");

const db = drizzle(process.env.DATABASE_URL);

async function main() {
  await db.delete(products);
  await db.delete(categories);

  const furniture = await db
    .insert(categories)
    .values({
      name: "Furniture",
      slug: "furniture",
    })
    .returning();

  const smartphones = await db
    .insert(categories)
    .values({
      name: "Smartphones",
      slug: "smartphones",
    })
    .returning();

  const tablets = await db
    .insert(categories)
    .values({
      name: "Tablets",
      slug: "tablets",
    })
    .returning();

  const mobileAccessories = await db
    .insert(categories)
    .values({
      name: "Mobile Accessories",
      slug: "mobile-accessories",
    })
    .returning();

  const sunglasses = await db
    .insert(categories)
    .values({
      name: "Sunglasses",
      slug: "sunglasses",
    })
    .returning();

  const homeDecoration = await db
    .insert(categories)
    .values({
      name: "Home Decoration",
      slug: "home-decoration",
    })
    .returning();

  const laptops = await db
    .insert(categories)
    .values({
      name: "Laptops",
      slug: "laptops",
    })
    .returning();

  const sports = await db
    .insert(categories)
    .values({
      name: "Sports",
      slug: "sports",
    })
    .returning();

  const productData: (typeof products.$inferInsert)[] = [
    // ============ FURNITURE (5 products) ============
    {
      name: "Annibale Colombo Bed",
      slug: "annibale-colombo-bed",
      description:
        "Luxurious and elegant bed frame crafted with high-quality materials. Italian craftsmanship meets modern comfort for restful sleep.",
      price: 1899.99,
      image:
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp",
      categoryId: furniture[0].id,
    },
    {
      name: "Annibale Colombo Sofa",
      slug: "annibale-colombo-sofa",
      description:
        "Sophisticated and comfortable seating option featuring premium upholstery. Perfect centerpiece for living rooms and lounges.",
      price: 2499.99,
      image:
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp",
      categoryId: furniture[0].id,
    },
    {
      name: "Bedside Table African Cherry",
      slug: "bedside-table-african-cherry",
      description:
        "Stylish and functional addition to your bedroom with African cherry wood finish. Features convenient storage drawer and shelf.",
      price: 299.99,
      image:
        "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp",
      categoryId: furniture[0].id,
    },
    {
      name: "Knoll Saarinen Executive Conference Chair",
      slug: "knoll-saarinen-executive-conference-chair",
      description:
        "Modern and ergonomic conference chair with sleek design. Perfect for executive offices and meeting rooms with all-day comfort.",
      price: 499.99,
      image:
        "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp",
      categoryId: furniture[0].id,
    },
    {
      name: "Wooden Bathroom Sink With Mirror",
      slug: "wooden-bathroom-sink-with-mirror",
      description:
        "Unique and stylish bathroom vanity combining natural wood with modern functionality. Includes integrated mirror and storage.",
      price: 799.99,
      image:
        "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp",
      categoryId: furniture[0].id,
    },

    // ============ SMARTPHONES (6 products) ============
    {
      name: "iPhone 13 Pro",
      slug: "iphone-13-pro",
      description:
        "Cutting-edge smartphone with powerful camera system and A15 Bionic chip. ProMotion display delivers incredibly fluid scrolling.",
      price: 1099.99,
      image:
        "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp",
      categoryId: smartphones[0].id,
    },
    {
      name: "iPhone X",
      slug: "iphone-x",
      description:
        "Flagship smartphone featuring bezel-less OLED display and Face ID technology. Powerful performance meets stunning design.",
      price: 899.99,
      image:
        "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/thumbnail.webp",
      categoryId: smartphones[0].id,
    },
    {
      name: "Samsung Galaxy S10",
      slug: "samsung-galaxy-s10",
      description:
        "Premium smartphone with dynamic AMOLED display and versatile triple camera system. Ultrasonic fingerprint scanner for security.",
      price: 699.99,
      image:
        "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/thumbnail.webp",
      categoryId: smartphones[0].id,
    },
    {
      name: "Samsung Galaxy S8",
      slug: "samsung-galaxy-s8",
      description:
        "Beautiful Infinity Display with curved edges and premium glass construction. Powerful performance for all your mobile needs.",
      price: 499.99,
      image:
        "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/thumbnail.webp",
      categoryId: smartphones[0].id,
    },
    {
      name: "Oppo F19 Pro Plus",
      slug: "oppo-f19-pro-plus",
      description:
        "Feature-rich smartphone with focus on camera capabilities. AI-powered quad camera and ultra-night video for stunning shots.",
      price: 399.99,
      image:
        "https://cdn.dummyjson.com/product-images/smartphones/oppo-f19-pro-plus/thumbnail.webp",
      categoryId: smartphones[0].id,
    },
    {
      name: "Realme XT",
      slug: "realme-xt",
      description:
        "Mid-range smartphone with 64MP quad camera and Super AMOLED display. Fast charging technology keeps you powered all day.",
      price: 349.99,
      image:
        "https://cdn.dummyjson.com/product-images/smartphones/realme-xt/thumbnail.webp",
      categoryId: smartphones[0].id,
    },

    // ============ TABLETS (3 products) ============
    {
      name: "iPad Mini 2021 Starlight",
      slug: "ipad-mini-2021-starlight",
      description:
        "Compact and powerful tablet with A15 Bionic chip. Liquid Retina display and Apple Pencil support for creativity on the go.",
      price: 499.99,
      image:
        "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/thumbnail.webp",
      categoryId: tablets[0].id,
    },
    {
      name: "Samsung Galaxy Tab S8 Plus Grey",
      slug: "samsung-galaxy-tab-s8-plus-grey",
      description:
        "High-performance Android tablet with stunning AMOLED display. S Pen included for drawing, note-taking, and productivity.",
      price: 599.99,
      image:
        "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/thumbnail.webp",
      categoryId: tablets[0].id,
    },
    {
      name: "Samsung Galaxy Tab White",
      slug: "samsung-galaxy-tab-white",
      description:
        "Sleek and versatile Android tablet perfect for entertainment and work. Lightweight design with long-lasting battery.",
      price: 349.99,
      image:
        "https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-white/thumbnail.webp",
      categoryId: tablets[0].id,
    },

    // ============ MOBILE ACCESSORIES (5 products) ============
    {
      name: "Apple AirPods Max Silver",
      slug: "apple-airpods-max-silver",
      description:
        "Premium over-ear headphones with high-fidelity audio and active noise cancellation. Computational audio for immersive listening.",
      price: 549.99,
      image:
        "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp",
      categoryId: mobileAccessories[0].id,
    },
    {
      name: "Apple MagSafe Battery Pack",
      slug: "apple-magsafe-battery-pack",
      description:
        "Portable battery pack that attaches magnetically to your iPhone. Convenient wireless charging on the go.",
      price: 99.99,
      image:
        "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-magsafe-battery-pack/thumbnail.webp",
      categoryId: mobileAccessories[0].id,
    },
    {
      name: "Apple Watch Series 4 Gold",
      slug: "apple-watch-series-4-gold",
      description:
        "Stylish smartwatch with advanced health features including ECG and fall detection. GPS and cellular connectivity.",
      price: 349.99,
      image:
        "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp",
      categoryId: mobileAccessories[0].id,
    },
    {
      name: "Beats Flex Wireless Earphones",
      slug: "beats-flex-wireless-earphones",
      description:
        "Comfortable wireless earphones with all-day battery life. Magnetic earbuds and Apple W1 chip for seamless pairing.",
      price: 49.99,
      image:
        "https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/thumbnail.webp",
      categoryId: mobileAccessories[0].id,
    },
    {
      name: "Apple HomePod Mini Cosmic Grey",
      slug: "apple-homepod-mini-cosmic-grey",
      description:
        "Compact smart speaker with impressive sound quality. Siri integration for voice control and smart home automation.",
      price: 99.99,
      image:
        "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/thumbnail.webp",
      categoryId: mobileAccessories[0].id,
    },

    // ============ SUNGLASSES (5 products) ============
    {
      name: "Black Sun Glasses",
      slug: "black-sun-glasses",
      description:
        "Classic and stylish sunglasses with sleek black frame. UV-protected lenses shield your eyes while looking fashionable.",
      price: 29.99,
      image:
        "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/thumbnail.webp",
      categoryId: sunglasses[0].id,
    },
    {
      name: "Classic Sun Glasses",
      slug: "classic-sun-glasses",
      description:
        "Timeless design with neutral frame and UV-protected lenses. Versatile style that complements any outfit.",
      price: 24.99,
      image:
        "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/thumbnail.webp",
      categoryId: sunglasses[0].id,
    },
    {
      name: "Green and Black Glasses",
      slug: "green-and-black-glasses",
      description:
        "Bold combination of green and black colors for a unique look. High-quality lenses with excellent UV protection.",
      price: 34.99,
      image:
        "https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/thumbnail.webp",
      categoryId: sunglasses[0].id,
    },
    {
      name: "Party Glasses",
      slug: "party-glasses",
      description:
        "Fun and trendy glasses designed to add flair to your party outfit. Unique shapes and colors for standing out.",
      price: 19.99,
      image:
        "https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/thumbnail.webp",
      categoryId: sunglasses[0].id,
    },
    {
      name: "Sunglasses",
      slug: "sunglasses-classic",
      description:
        "Stylish everyday sunglasses with classic design. Provides complete UV protection while keeping you looking sharp.",
      price: 22.99,
      image:
        "https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/thumbnail.webp",
      categoryId: sunglasses[0].id,
    },

    // ============ HOME DECORATION (5 products) ============
    {
      name: "Decoration Swing",
      slug: "decoration-swing",
      description:
        "Charming addition to your home decor crafted with intricate details. Perfect accent piece for shelves and tables.",
      price: 59.99,
      image:
        "https://cdn.dummyjson.com/product-images/home-decoration/decoration-swing/thumbnail.webp",
      categoryId: homeDecoration[0].id,
    },
    {
      name: "Family Tree Photo Frame",
      slug: "family-tree-photo-frame",
      description:
        "Sentimental and stylish way to display your cherished family photos. Beautiful tree design holds multiple pictures.",
      price: 29.99,
      image:
        "https://cdn.dummyjson.com/product-images/home-decoration/family-tree-photo-frame/thumbnail.webp",
      categoryId: homeDecoration[0].id,
    },
    {
      name: "House Showpiece Plant",
      slug: "house-showpiece-plant",
      description:
        "Artificial plant that brings a touch of nature to your space. Low maintenance greenery that looks realistic year-round.",
      price: 39.99,
      image:
        "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/thumbnail.webp",
      categoryId: homeDecoration[0].id,
    },
    {
      name: "Plant Pot",
      slug: "plant-pot",
      description:
        "Stylish container for your favorite plants with sleek modern design. Perfect for indoor succulents and small plants.",
      price: 14.99,
      image:
        "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/thumbnail.webp",
      categoryId: homeDecoration[0].id,
    },
    {
      name: "Table Lamp",
      slug: "table-lamp",
      description:
        "Functional and decorative lighting solution for your living space. Modern design complements various interior styles.",
      price: 49.99,
      image:
        "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp",
      categoryId: homeDecoration[0].id,
    },

    // ============ LAPTOPS (5 products) ============
    {
      name: "Apple MacBook Pro 14 Inch Space Grey",
      slug: "apple-macbook-pro-14-inch-space-grey",
      description:
        "Powerful laptop with M1 Pro chip for exceptional performance. Stunning Retina display and all-day battery life for professionals.",
      price: 1999.99,
      image:
        "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp",
      categoryId: laptops[0].id,
    },
    {
      name: "Asus Zenbook Pro Dual Screen Laptop",
      slug: "asus-zenbook-pro-dual-screen-laptop",
      description:
        "High-performance laptop with dual screens for productivity and versatility. Perfect for creative professionals.",
      price: 1799.99,
      image:
        "https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/thumbnail.webp",
      categoryId: laptops[0].id,
    },
    {
      name: "Huawei Matebook X Pro",
      slug: "huawei-matebook-x-pro",
      description:
        "Slim and stylish laptop with high-resolution touchscreen display. Premium experience for users on the go.",
      price: 1399.99,
      image:
        "https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/thumbnail.webp",
      categoryId: laptops[0].id,
    },
    {
      name: "Lenovo Yoga 920",
      slug: "lenovo-yoga-920",
      description:
        "2-in-1 convertible laptop with flexible hinge. Use as laptop or tablet for versatility and portability.",
      price: 1099.99,
      image:
        "https://cdn.dummyjson.com/product-images/laptops/lenovo-yoga-920/thumbnail.webp",
      categoryId: laptops[0].id,
    },
    {
      name: "New DELL XPS 13 9300 Laptop",
      slug: "new-dell-xps-13-9300-laptop",
      description:
        "Compact and powerful with virtually borderless InfinityEdge display. High-end performance for various tasks.",
      price: 1499.99,
      image:
        "https://cdn.dummyjson.com/product-images/laptops/new-dell-xps-13-9300-laptop/thumbnail.webp",
      categoryId: laptops[0].id,
    },

    // ============ SPORTS ACCESSORIES (6 products) ============
    {
      name: "Basketball",
      slug: "basketball",
      description:
        "Official size basketball designed for indoor and outdoor play. Durable construction with excellent grip and bounce.",
      price: 14.99,
      image:
        "https://cdn.dummyjson.com/product-images/sports-accessories/basketball/thumbnail.webp",
      categoryId: sports[0].id,
    },
    {
      name: "Tennis Racket",
      slug: "tennis-racket",
      description:
        "Professional-grade tennis racket with optimal balance and power. Lightweight frame for quick maneuvers on the court.",
      price: 49.99,
      image:
        "https://cdn.dummyjson.com/product-images/sports-accessories/tennis-racket/thumbnail.webp",
      categoryId: sports[0].id,
    },
    {
      name: "Cricket Bat",
      slug: "cricket-bat",
      description:
        "Premium willow cricket bat for powerful strokes. Perfectly balanced for both defensive and attacking play.",
      price: 29.99,
      image:
        "https://cdn.dummyjson.com/product-images/sports-accessories/cricket-bat/thumbnail.webp",
      categoryId: sports[0].id,
    },
    {
      name: "Football",
      slug: "football",
      description:
        "Professional soccer ball with durable synthetic leather cover. FIFA-approved size and weight for authentic gameplay.",
      price: 17.99,
      image:
        "https://cdn.dummyjson.com/product-images/sports-accessories/football/thumbnail.webp",
      categoryId: sports[0].id,
    },
    {
      name: "Volleyball",
      slug: "volleyball",
      description:
        "Competition-grade volleyball with soft touch panel. Ideal for beach and indoor volleyball games.",
      price: 11.99,
      image:
        "https://cdn.dummyjson.com/product-images/sports-accessories/volleyball/thumbnail.webp",
      categoryId: sports[0].id,
    },
    {
      name: "Golf Ball",
      slug: "golf-ball",
      description:
        "High-performance golf ball with dimpled design for maximum distance. Soft feel and excellent control around the greens.",
      price: 9.99,
      image:
        "https://cdn.dummyjson.com/product-images/sports-accessories/golf-ball/thumbnail.webp",
      categoryId: sports[0].id,
    },
  ];

  await db.insert(products).values(productData);
}

main()
  .then(() => {
    console.log("Seeding complete!");
    process.exit(0);
  })
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  });
