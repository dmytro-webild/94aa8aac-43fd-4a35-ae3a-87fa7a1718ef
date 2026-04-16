"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Headphones, RotateCcw } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="medium"
        background="floatingGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="SwiftDrop"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "sparkles-gradient",
      }}
      title="Upgrade Your Everyday Essentials"
      description="Discover curated products designed for quality and convenience. Shop the latest in tech, home, and lifestyle at SwiftDrop."
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
        {
          text: "View Features",
          href: "#features",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/autumn-still-life-arrangement_23-2149080525.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-happy-business-woman-posing-outdoors_23-2148603030.jpg",
          alt: "Happy customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businesswoman-glasses-portrait_1262-1461.jpg",
          alt: "Happy customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg",
          alt: "Happy customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-positive-businesswoman_1098-3531.jpg",
          alt: "Happy customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",
          alt: "Happy customer 5",
        },
      ]}
      avatarText="Trusted by 15k+ happy customers"
      marqueeItems={[
        {
          type: "text",
          text: "Free Shipping on Orders Over $50",
        },
        {
          type: "text-icon",
          text: "24/7 Premium Support",
          icon: Headphones,
        },
        {
          type: "text",
          text: "Secure Checkout Guaranteed",
        },
        {
          type: "text-icon",
          text: "30-Day Hassle-Free Returns",
          icon: RotateCcw,
        },
        {
          type: "text",
          text: "Global Shipping Available",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Smart Watch Series 5",
          price: "$199",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-unrecognizable-woman-dressed-beige-sportswear-wears-smartwatch-holds-bottle-fresh-water-takes-break-after-workout-faceless-sporty-female-model-feels-thirsty-training_273609-57744.jpg",
        },
        {
          id: "p2",
          name: "Pro Wireless Headphones",
          price: "$149",
          imageSrc: "http://img.b2bpic.net/free-photo/sound-producer-adjusting-volume-levels-home-studio-amplifier_482257-83377.jpg",
        },
        {
          id: "p3",
          name: "Fast Charge Hub",
          price: "$49",
          imageSrc: "http://img.b2bpic.net/free-photo/white-wireless-earbuds-with-case_53876-96327.jpg",
        },
        {
          id: "p4",
          name: "Pro Coffee Grinder",
          price: "$89",
          imageSrc: "http://img.b2bpic.net/free-photo/tool-used-coffee-machine-coffee-making-process_23-2150187522.jpg",
        },
        {
          id: "p5",
          name: "Camera Gimbal V2",
          price: "$299",
          imageSrc: "http://img.b2bpic.net/free-photo/master-holds-new-screen-replacement-disassembled-smartphone-his-laboratory-tool-kit-with-instruments-laptop-front-him-white-table-space-your-text-right_346278-1201.jpg",
        },
        {
          id: "p6",
          name: "Ergo Stand Pro",
          price: "$59",
          imageSrc: "http://img.b2bpic.net/free-photo/agency-office-worker-virtual-remote-video-conference-with-accounting-manager-talking-about-business-plan-asian-team-leader-internet-online-call-conversation-with-agency-colleague_482257-38745.jpg",
        },
      ]}
      title="Trending Essentials"
      description="Hand-picked products that combine style, function, and performance."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      negativeCard={{
        items: [
          "No hidden processing fees",
          "No compromise on product quality",
          "No long-term contracts",
        ],
      }}
      positiveCard={{
        items: [
          "Fast 2-3 day shipping on all orders",
          "Verified 5-star customer support",
          "Advanced secure encrypted checkout",
        ],
      }}
      title="Why Choose SwiftDrop?"
      description="We prioritize quality, speed, and security in every order."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          title: "Happy Customers",
          value: "15k+",
          description: "Trusted by customers globally",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-open-closed-cardboard-boxes_107791-16818.jpg",
        },
        {
          id: "m2",
          title: "Products Delivered",
          value: "50k+",
          description: "Safe arrivals guaranteed",
          imageSrc: "http://img.b2bpic.net/free-vector/tick-circle-star-line-glyph-flat_78370-1003.jpg",
        },
        {
          id: "m3",
          title: "Years Experience",
          value: "5+",
          description: "Commitment since 2019",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smartphone-atm_23-2148264023.jpg",
        },
      ]}
      title="Our Growth & Impact"
      description="Numbers speak for our commitment to excellence."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "LogisticsCo",
        "GlobalShp",
        "SecurePay",
        "QualityGuard",
        "FastFlow",
        "DirectNet",
        "PrimeTrade",
      ]}
      title="Trusted Partner Brands"
      description="Partnering with the leading logistics and quality providers."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          role: "Designer",
          testimonial: "Excellent service and fast delivery! My products arrived in perfect condition.",
          imageSrc: "http://img.b2bpic.net/free-photo/employee-working-with-trendy-clothes_482257-78860.jpg",
        },
        {
          id: "t2",
          name: "James Chen",
          role: "Tech Lead",
          testimonial: "Seamless shopping experience. The quality is better than expected.",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
        },
        {
          id: "t3",
          name: "Emma Wilson",
          role: "Manager",
          testimonial: "SwiftDrop has become my go-to store for office essentials.",
          imageSrc: "http://img.b2bpic.net/free-photo/photographer-exploring-abandoned-location_23-2150974339.jpg",
        },
        {
          id: "t4",
          name: "David Park",
          role: "Developer",
          testimonial: "Reliable, fast, and easy to use. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-teenager-talking-phone_23-2148804651.jpg",
        },
        {
          id: "t5",
          name: "Alice Brown",
          role: "Writer",
          testimonial: "The best selection of curated goods I've seen online.",
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-shot-pretty-girl-with-clean-skin-perfect-smile-having-fun-coffee-shop_273609-9039.jpg",
        },
      ]}
      title="What Our Customers Say"
      description="Don't just take our word for it."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How long is shipping?",
          content: "Most orders arrive within 2-3 business days.",
        },
        {
          id: "f2",
          title: "Can I return items?",
          content: "Yes, we offer a 30-day no-hassle return policy.",
        },
        {
          id: "f3",
          title: "Do you ship internationally?",
          content: "Yes, we ship to over 50 countries worldwide.",
        },
        {
          id: "f4",
          title: "Is my payment secure?",
          content: "We use bank-grade 256-bit encryption for all payments.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Need more information? Check our common questions."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Stay Updated"
      title="Join Our Newsletter"
      description="Subscribe for exclusive deals and new product arrivals."
      buttons={[
        {
          text: "Subscribe Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/arranging-order-deliveries-using-invoice-identification-codes_482257-83415.jpg"
      logoText="SwiftDrop"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "New Arrivals",
              href: "#products",
            },
            {
              label: "Best Sellers",
              href: "#products",
            },
            {
              label: "Sale",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Returns",
              href: "#",
            },
            {
              label: "Contact",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Blog",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
