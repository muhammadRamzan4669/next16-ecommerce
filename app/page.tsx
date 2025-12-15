import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import ReviewsCarousel from "@/components/reviews-carousel";

export const metadata: Metadata = {
  title: "SHOP.CO | Find Clothes That Matches Your Style",
  description: "Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.",
};

// Local Images - Hero
const imgHero = "/images/hero/hero-couple.jpg";
const imgStarLarge = "/images/hero/star-large.svg";
const imgStarSmall = "/images/hero/star-small.svg";

// Local Images - Brand Logos
const imgVersace = "/images/brands/versace.svg";
const imgZara = "/images/brands/zara.svg";
const imgGucci = "/images/brands/gucci.svg";
const imgPrada = "/images/brands/prada.svg";
const imgCalvinKlein = "/images/brands/calvinklein.svg";

// Local Images - Products
const imgTshirtTape = "/images/products/tshirt-tape.png";
const imgSkinnyJeans = "/images/products/skinny-jeans.png";
const imgCheckeredShirt = "/images/products/checkered-shirt.png";
const imgSleeveStriped = "/images/products/sleeve-striped.png";
const imgVerticalStriped = "/images/products/vertical-striped.png";
const imgCourageGraphic = "/images/products/courage-graphic.png";
const imgBermudaShorts = "/images/products/bermuda-shorts.png";
const imgFadedSkinnyJeans = "/images/products/faded-jeans.png";

// Local Images - Dress Styles
const imgCasual = "/images/styles/casual.png";
const imgFormal = "/images/styles/formal.png";
const imgParty = "/images/styles/party.png";
const imgGym = "/images/styles/gym.png";

// Product Data - New Arrivals (Exact from Figma)
const newArrivals = [
  {
    id: "1",
    slug: "t-shirt-with-tape-details",
    name: "T-shirt with Tape Details",
    image: imgTshirtTape,
    price: 120,
    rating: 4.5,
    originalPrice: null,
    discount: null,
  },
  {
    id: "2",
    slug: "skinny-fit-jeans",
    name: "Skinny Fit Jeans",
    image: imgSkinnyJeans,
    price: 240,
    rating: 3.5,
    originalPrice: 260,
    discount: 20,
  },
  {
    id: "3",
    slug: "checkered-shirt",
    name: "Checkered Shirt",
    image: imgCheckeredShirt,
    price: 180,
    rating: 4.5,
    originalPrice: null,
    discount: null,
  },
  {
    id: "4",
    slug: "sleeve-striped-t-shirt",
    name: "Sleeve Striped T-shirt",
    image: imgSleeveStriped,
    price: 130,
    rating: 4.5,
    originalPrice: 160,
    discount: 30,
  },
];

// Product Data - Top Selling (Exact from Figma)
const topSelling = [
  {
    id: "5",
    slug: "vertical-striped-shirt",
    name: "Vertical Striped Shirt",
    image: imgVerticalStriped,
    price: 212,
    rating: 5.0,
    originalPrice: 232,
    discount: 20,
  },
  {
    id: "6",
    slug: "courage-graphic-t-shirt",
    name: "Courage Graphic T-shirt",
    image: imgCourageGraphic,
    price: 145,
    rating: 4.0,
    originalPrice: null,
    discount: null,
  },
  {
    id: "7",
    slug: "loose-fit-bermuda-shorts",
    name: "Loose Fit Bermuda Shorts",
    image: imgBermudaShorts,
    price: 80,
    rating: 3.0,
    originalPrice: null,
    discount: null,
  },
  {
    id: "8",
    slug: "faded-skinny-jeans",
    name: "Faded Skinny Jeans",
    image: imgFadedSkinnyJeans,
    price: 210,
    rating: 4.5,
    originalPrice: null,
    discount: null,
  },
];


// Rating Stars Component
function RatingStars({ rating, showValue = true }: { rating: number; showValue?: boolean }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  return (
    <div className="flex items-center gap-[13px]">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => {
          const isFull = i < fullStars;
          const isHalf = i === fullStars && hasHalfStar;
          return (
            <Star
              key={i}
              className={`h-[18.49px] w-[18.49px] ${
                isFull
                  ? "fill-[#FFC633] text-[#FFC633]"
                  : isHalf
                  ? "fill-[#FFC633]/50 text-[#FFC633]"
                  : "fill-[#FFC633]/30 text-[#FFC633]/30"
              }`}
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm text-black">
          {rating.toFixed(1)}/<span className="text-black/60">5</span>
        </span>
      )}
    </div>
  );
}

// Product Card Component (Pixel Perfect)
function ProductCard({
  product,
}: {
  product: typeof newArrivals[0];
}) {
  return (
    <Link href={`/product/${product.slug}`} className="group">
      {/* Product Image - 295px width x 298px height per Figma */}
      <div className="relative bg-[#f0eeed] rounded-[20px] overflow-hidden h-[200px] lg:h-[298px] mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      
      {/* Product Info */}
      <h3 className="font-bold text-base lg:text-xl text-black mb-2 leading-tight">
        {product.name}
      </h3>
      
      <RatingStars rating={product.rating} />
      
      <div className="flex items-center gap-[10px] mt-2">
        <span className="font-bold text-xl lg:text-2xl text-black">
          ${product.price}
        </span>
        {product.originalPrice && (
          <>
            <span className="font-bold text-xl lg:text-2xl text-black/40 line-through">
              ${product.originalPrice}
            </span>
            <span className="bg-[#FF3333]/10 text-[#FF3333] text-xs font-medium px-[14px] py-[6px] rounded-[62px]">
              -{product.discount}%
            </span>
          </>
        )}
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#f2f0f1] overflow-hidden">
        <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
          <div className="grid lg:grid-cols-2 items-center min-h-[663px]">
            {/* Left Content */}
            <div className="py-10 lg:py-0 z-10">
              <h1 className="font-display text-[36px] lg:text-[64px] font-bold text-black leading-[1] mb-5 lg:mb-8">
                FIND CLOTHES THAT MATCHES YOUR STYLE
              </h1>
              <p className="text-base text-black/60 leading-[22px] mb-6 lg:mb-8 max-w-[545px]">
                Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center justify-center bg-black text-white text-base font-medium rounded-[62px] px-[54px] h-[52px] w-[210px] hover:bg-black/90 transition-colors"
              >
                Shop Now
              </Link>
              
              {/* Stats */}
              <div className="flex flex-wrap items-center gap-6 lg:gap-8 mt-10 lg:mt-12">
                <div>
                  <p className="font-bold text-[24px] lg:text-[40px] text-black leading-none">200+</p>
                  <p className="text-xs lg:text-base text-black/60 leading-[22px]">International Brands</p>
                </div>
                <div className="h-[74px] w-px bg-black/10 hidden lg:block" />
                <div>
                  <p className="font-bold text-[24px] lg:text-[40px] text-black leading-none">2,000+</p>
                  <p className="text-xs lg:text-base text-black/60 leading-[22px]">High-Quality Products</p>
                </div>
                <div className="h-[74px] w-px bg-black/10 hidden lg:block" />
                <div>
                  <p className="font-bold text-[24px] lg:text-[40px] text-black leading-none">30,000+</p>
                  <p className="text-xs lg:text-base text-black/60 leading-[22px]">Happy Customers</p>
                </div>
              </div>
            </div>
            
            {/* Right Content - Hero Image */}
            <div className="relative hidden lg:flex items-end justify-end h-full overflow-hidden">
              {/* Hero couple image */}
              <div className="absolute inset-0">
                <Image
                  src={imgHero}
                  alt="Fashion models"
                  fill
                  className="object-cover object-[50%_50%]"
                  priority
                />
              </div>
              {/* Decorative Stars */}
              <div className="absolute top-[86px] right-[60px] z-10">
                <Image
                  src={imgStarLarge}
                  alt=""
                  width={104}
                  height={104}
                  className="w-[104px] h-[104px]"
                />
              </div>
              <div className="absolute bottom-[280px] left-[60px] z-10">
                <Image
                  src={imgStarSmall}
                  alt=""
                  width={56}
                  height={56}
                  className="w-[56px] h-[56px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Logos */}
      <section className="bg-black py-10 lg:py-11 h-[122px] flex items-center">
        <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-6 lg:gap-0">
            <Image src={imgVersace} alt="Versace" width={166} height={33} className="h-[33px] w-auto brightness-0 invert" />
            <Image src={imgZara} alt="Zara" width={91} height={38} className="h-[38px] w-auto brightness-0 invert" />
            <Image src={imgGucci} alt="Gucci" width={156} height={36} className="h-[36px] w-auto brightness-0 invert" />
            <Image src={imgPrada} alt="Prada" width={194} height={32} className="h-[32px] w-auto brightness-0 invert" />
            <Image src={imgCalvinKlein} alt="Calvin Klein" width={206} height={33} className="h-[33px] w-auto brightness-0 invert" />
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-12 lg:py-[72px]">
        <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
          <h2 className="font-display text-[32px] lg:text-[48px] font-bold text-black text-center mb-8 lg:mb-[55px]">
            NEW ARRIVALS
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="flex justify-center mt-8 lg:mt-9">
            <Link
              href="/products"
              className="inline-flex items-center justify-center border border-black/10 text-black text-base font-medium rounded-[62px] px-[54px] h-[52px] hover:bg-black hover:text-white transition-colors min-w-[218px]"
            >
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
        <div className="h-px bg-black/10" />
      </div>

      {/* Top Selling Section */}
      <section className="py-12 lg:py-[72px]">
        <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
          <h2 className="font-display text-[32px] lg:text-[48px] font-bold text-black text-center mb-8 lg:mb-[55px] uppercase">
            top selling
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {topSelling.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="flex justify-center mt-8 lg:mt-9">
            <Link
              href="/products"
              className="inline-flex items-center justify-center border border-black/10 text-black text-base font-medium rounded-[62px] px-[54px] h-[52px] hover:bg-black hover:text-white transition-colors min-w-[218px]"
            >
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* Browse by Dress Style */}
      <section className="py-12 lg:py-[80px]">
        <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
          <div className="bg-[#f0f0f0] rounded-[40px] px-6 lg:px-16 py-10 lg:py-[70px]">
            <h2 className="font-display text-[32px] lg:text-[48px] font-bold text-black text-center mb-8 lg:mb-[64px] uppercase">
              BROWSE BY dress STYLE
            </h2>
            
            {/* Row 1 - Casual (407px) + Formal (684px) = 1111px total + 20px gap = 1131px */}
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 mb-4 lg:mb-5">
              <Link
                href="/products?style=casual"
                className="relative h-[190px] lg:h-[289px] w-full lg:w-[407px] lg:shrink-0 rounded-[20px] overflow-hidden bg-white group"
              >
                <Image
                  src={imgCasual}
                  alt="Casual"
                  fill
                  className="object-cover object-right scale-x-[-1] group-hover:scale-x-[-1.05] group-hover:scale-y-[1.05] transition-transform duration-500"
                />
                <span className="absolute top-[25px] lg:top-[31px] left-[24px] lg:left-[36px] font-bold text-2xl lg:text-[36px] text-black">
                  Casual
                </span>
              </Link>
              
              <Link
                href="/products?style=formal"
                className="relative h-[190px] lg:h-[289px] w-full lg:flex-1 rounded-[20px] overflow-hidden bg-white group"
              >
                <Image
                  src={imgFormal}
                  alt="Formal"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-[25px] lg:top-[31px] left-[24px] lg:left-[36px] font-bold text-2xl lg:text-[36px] text-black">
                  Formal
                </span>
              </Link>
            </div>
            
            {/* Row 2 - Party (684px) + Gym (407px) */}
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
              <Link
                href="/products?style=party"
                className="relative h-[190px] lg:h-[289px] w-full lg:flex-1 rounded-[20px] overflow-hidden bg-white group"
              >
                <Image
                  src={imgParty}
                  alt="Party"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-[25px] lg:top-[31px] left-[24px] lg:left-[36px] font-bold text-2xl lg:text-[36px] text-black">
                  Party
                </span>
              </Link>
              
              <Link
                href="/products?style=gym"
                className="relative h-[190px] lg:h-[289px] w-full lg:w-[407px] lg:shrink-0 rounded-[20px] overflow-hidden bg-white group"
              >
                <Image
                  src={imgGym}
                  alt="Gym"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-[25px] lg:top-[31px] left-[24px] lg:left-[36px] font-bold text-2xl lg:text-[36px] text-black">
                  Gym
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <ReviewsCarousel />
    </main>
  );
}
