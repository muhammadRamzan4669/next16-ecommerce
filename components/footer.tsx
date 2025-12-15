import Link from "next/link";
import Image from "next/image";
import { Twitter, Facebook, Instagram, Github } from "lucide-react";
import NewsletterForm from "@/components/newsletter-form";

// Local Payment Badge Images
const imgBadgeVisa = "/images/payments/visa.svg";
const imgBadgeMastercard = "/images/payments/mastercard.svg";
const imgBadgePaypal = "/images/payments/paypal.svg";
const imgBadgeApplePay = "/images/payments/applepay.svg";
const imgBadgeGooglePay = "/images/payments/gpay.svg";

const footerLinks = {
  company: {
    title: "COMPANY",
    links: [
      { name: "About", href: "/about" },
      { name: "Features", href: "/features" },
      { name: "Works", href: "/works" },
      { name: "Career", href: "/career" },
    ],
  },
  help: {
    title: "HELP",
    links: [
      { name: "Customer Support", href: "/support" },
      { name: "Delivery Details", href: "/delivery" },
      { name: "Terms & Conditions", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
    ],
  },
  faq: {
    title: "FAQ",
    links: [
      { name: "Account", href: "/faq/account" },
      { name: "Manage Deliveries", href: "/faq/deliveries" },
      { name: "Orders", href: "/faq/orders" },
      { name: "Payments", href: "/faq/payments" },
    ],
  },
  resources: {
    title: "RESOURCES",
    links: [
      { name: "Free eBooks", href: "/ebooks" },
      { name: "Development Tutorial", href: "/tutorials" },
      { name: "How to - Blog", href: "/blog" },
      { name: "Youtube Playlist", href: "/youtube" },
    ],
  },
};

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Github, href: "https://github.com", label: "Github" },
];

const paymentMethods = [
  { name: "Visa", src: imgBadgeVisa },
  { name: "Mastercard", src: imgBadgeMastercard },
  { name: "PayPal", src: imgBadgePaypal },
  { name: "Apple Pay", src: imgBadgeApplePay },
  { name: "Google Pay", src: imgBadgeGooglePay },
];

export default function Footer() {
  return (
    <footer className="w-full">
      {/* Newsletter Section */}
      <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
        <div className="bg-black rounded-[20px] px-8 lg:px-16 py-9 flex flex-col lg:flex-row items-center justify-between gap-8 -mb-[90px] relative z-10">
          <h2 className="font-display text-[32px] lg:text-[40px] font-bold text-white leading-[45px] lg:w-[551px]">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <NewsletterForm />
        </div>
      </div>
      
      {/* Main Footer */}
      <div className="bg-[#f0f0f0] pt-[140px] pb-[50px]">
        <div className="container mx-auto px-4 lg:px-[100px] max-w-[1440px]">
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
            {/* Brand Section */}
            <div className="max-w-[248px]">
              <Link href="/" className="font-display text-[33.455px] font-bold text-black leading-none">
                SHOP.CO
              </Link>
              <p className="text-sm text-black/60 leading-[22px] mt-6">
                We have clothes that suits your style and which you're proud to wear. From women to men.
              </p>
              <div className="flex items-center gap-3 mt-[35px]">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-7 h-7 rounded-full bg-white border border-black/20 flex items-center justify-center hover:bg-black hover:text-white transition-colors group"
                    aria-label={social.label}
                  >
                    <social.icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
            
            {/* Links Sections */}
            {Object.entries(footerLinks).map(([key, section]) => (
              <div key={key} className="min-w-[104px]">
                <h3 className="font-medium text-base text-black tracking-[3px] uppercase mb-6 leading-[18px]">
                  {section.title}
                </h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-base text-black/60 hover:text-black transition-colors leading-[19px]"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-black/10 mt-[50px] pt-6 flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="text-sm text-black/60">
              Shop.co © 2000-2023, All Rights Reserved
            </p>
            <div className="flex items-center gap-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.name}
                  className="relative h-[30.03px] w-[46.61px]"
                >
                  <Image
                    src={method.src}
                    alt={method.name}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
