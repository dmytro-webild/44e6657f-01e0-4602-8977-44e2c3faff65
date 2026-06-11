"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, Compass, Feather, Fish, Flame, Leaf, Package, Smile, Star, Users, Utensils, Vegan } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="grid"
        cardStyle="inset"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Specials",
          id: "#specials",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Reserve Your Table Now",
        href: "#contact",
      }}
      topBarButton={{
        text: "Order Online Today",
        href: "#",
      }}
      logoSrc="http://img.b2bpic.net/free-photo/burger-disposal-cup-sauce-bottle-french-fries-food-parcel-white-background_23-2147904845.jpg"
      logoAlt="Terracotta Eatery Logo"
      brandName="Terracotta Eatery"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      imagePosition="right"
      title="Fresh Flavours, Local Comfort, Every Visit"
      description="Discover authentic dining at Terracotta Eatery in Plattekloof Village. Dine in, take away, or order online—quality food made simple."
      kpis={[
        {
          value: "10+",
          label: "Years in Service",
        },
        {
          value: "200+",
          label: "Dine-in Guests Daily",
        },
        {
          value: "4.8",
          label: "Customer Rating",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Reserve Your Table Now",
          href: "#contact",
        },
        {
          text: "Order Online Today",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-chicken-lamb-potato-kebab-served-with-sour-sauce_140725-8894.jpg?_wi=1"
      imageAlt="Delicious food spread on a restaurant table"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-diverse-women-together_23-2151682134.jpg",
          alt: "Smiling chef",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-with-smartphone_23-2148294016.jpg",
          alt: "Content diner",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-disposable-coffee-cup_107420-12313.jpg",
          alt: "Restaurant owner",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-painting-watercolors_23-2150170382.jpg",
          alt: "Friendly waiter",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-restaurant-waiter-wearing-professional-uniform-apron_482257-111601.jpg",
          alt: "Team member",
        },
      ]}
      avatarText="Join our growing family of happy diners!"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Fresh Ingredients",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Daily Specials",
          icon: Utensils,
        },
        {
          type: "text-icon",
          text: "Online Ordering",
          icon: Package,
        },
        {
          type: "text-icon",
          text: "Friendly Service",
          icon: Smile,
        },
        {
          type: "text-icon",
          text: "Family Friendly",
          icon: Users,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Our Story: Passion for Food and Community"
      description="Terracotta Eatery was founded with a simple vision: to bring people together over exceptional food made from the freshest local ingredients. Nestled in the heart of Plattekloof Village, we pride ourselves on offering a welcoming atmosphere where every meal is a celebration of flavour and comfort."
      bulletPoints={[
        {
          title: "Fresh Local Ingredients",
          description: "Sourced daily from Cape Town's best markets to ensure peak freshness and flavour.",
        },
        {
          title: "Artisan Craftsmanship",
          description: "Our chefs blend traditional techniques with innovative flair to create memorable dishes.",
        },
        {
          title: "Community Hub",
          description: "More than just a restaurant, we're a place for friends and family to connect and share.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/chef-cooking-salad-with-mushrooms_23-2148471925.jpg?_wi=1"
      imageAlt="Chef preparing a dish in a modern kitchen"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Breakfast",
          name: "Classic English Breakfast",
          price: "R120",
          rating: 5,
          reviewCount: "89",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-spreading-honey-toast-having-black-tea_140725-7133.jpg",
          imageAlt: "Full English Breakfast",
        },
        {
          id: "p2",
          brand: "Lunch",
          name: "Gourmet Beef Burger",
          price: "R150",
          rating: 4,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-hamburger-meal-with-fries-cheese-generative-ai_188544-8488.jpg",
          imageAlt: "Gourmet Beef Burger",
        },
        {
          id: "p3",
          brand: "Dinner",
          name: "Pan-Seared Salmon",
          price: "R220",
          rating: 5,
          reviewCount: "75",
          imageSrc: "http://img.b2bpic.net/free-photo/spaghetti-pesto-salmon_1203-8402.jpg",
          imageAlt: "Pan-Seared Salmon",
        },
        {
          id: "p4",
          brand: "Dessert",
          name: "Decadent Chocolate Lava Cake",
          price: "R90",
          rating: 5,
          reviewCount: "60",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-chocolate-cake_23-2148549958.jpg",
          imageAlt: "Chocolate Lava Cake",
        },
        {
          id: "p5",
          brand: "Vegetarian",
          name: "Mediterranean Veggie Wrap",
          price: "R110",
          rating: 4,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/arabic-kebab-sandwich-wrapped-thin-pita_23-2148651102.jpg",
          imageAlt: "Mediterranean Veggie Wrap",
        },
        {
          id: "p6",
          brand: "Drinks",
          name: "Freshly Squeezed Orange Juice",
          price: "R50",
          rating: 5,
          reviewCount: "99",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-stylish-modern-woman-drinking-fresh-juice-from-glass-kitchen-holding_1258-195155.jpg",
          imageAlt: "Orange Juice",
        },
      ]}
      title="Explore Our Culinary Delights"
      description="From hearty breakfasts to gourmet dinners, our diverse menu is crafted to tantalize every palate. Discover your new favourite dish today!"
    />
  </div>

  <div id="specials" data-section="specials">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Chef's Signature Ribs",
          description: "Slow-cooked to perfection, smothered in our secret BBQ sauce.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/top-view-tray-with-food-meat-fish-meals-along-with-different-sauces-brown-wooden-desk-food-meal-meat-cuisine_140725-28351.jpg",
            imageAlt: "Chef's Signature Ribs",
          },
          items: [
            {
              icon: Flame,
              text: "Smokey & Tender",
            },
            {
              icon: Award,
              text: "Award-Winning Sauce",
            },
            {
              icon: Leaf,
              text: "Locally Sourced",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/burger-disposal-cup-sauce-bottle-french-fries-food-parcel-white-background_23-2147904845.jpg",
          imageAlt: "slow-cooked BBQ ribs plate",
        },
        {
          title: "Fresh Seafood Platter",
          description: "A lavish assortment of the day's freshest catch from the Cape coastline.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/prawn-plate-rice_1232-985.jpg",
            imageAlt: "Fresh Seafood Platter",
          },
          items: [
            {
              icon: Fish,
              text: "Daily Catch",
            },
            {
              icon: Compass,
              text: "Ocean Fresh",
            },
            {
              icon: Star,
              text: "Perfect for Sharing",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chicken-lamb-potato-kebab-served-with-sour-sauce_140725-8894.jpg?_wi=2",
          imageAlt: "slow-cooked BBQ ribs plate",
        },
        {
          title: "Vegetarian Halloumi Delight",
          description: "Grilled halloumi with roasted seasonal vegetables and a balsamic glaze.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-brie-cheese-walnuts_23-2148325970.jpg",
            imageAlt: "Vegetarian Halloumi Delight",
          },
          items: [
            {
              icon: Leaf,
              text: "Garden Fresh",
            },
            {
              icon: Vegan,
              text: "Rich Flavours",
            },
            {
              icon: Feather,
              text: "Healthy Option",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/chef-cooking-salad-with-mushrooms_23-2148471925.jpg?_wi=2",
          imageAlt: "slow-cooked BBQ ribs plate",
        },
      ]}
      title="Our Signature Dishes & Daily Specials"
      description="Experience the best of Terracotta Eatery with our hand-picked signature dishes and ever-changing daily specials, crafted to perfection."
    />
  </div>

  <div id="plans" data-section="plans">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "dinein",
          badge: "Casual Dining",
          price: "R200-R300",
          subtitle: "Per Person (Average)",
          buttons: [
            {
              text: "View Full Menu",
              href: "#menu",
            },
          ],
          features: [
            "Cozy Ambiance",
            "Full Table Service",
            "Extensive Wine List",
            "Daily Specials Available",
          ],
        },
        {
          id: "takeaway",
          badge: "Convenient Takeaway",
          price: "R150-R250",
          subtitle: "Per Person (Average)",
          buttons: [
            {
              text: "Order Online",
              href: "#",
            },
          ],
          features: [
            "Quick & Easy Pickup",
            "Online Ordering System",
            "Eco-Friendly Packaging",
            "Family Meal Deals",
          ],
        },
        {
          id: "groupbundle",
          badge: "Group Celebrations",
          badgeIcon: Users,
          price: "Custom Quote",
          subtitle: "For 8+ Guests",
          buttons: [
            {
              text: "Inquire Now",
              href: "#contact",
            },
          ],
          features: [
            "Dedicated Event Planner",
            "Custom Set Menus",
            "Private Dining Options",
            "Pre-Order Available",
          ],
        },
      ]}
      title="Dining Options & Group Bundles"
      description="Whether you're planning an intimate dinner or a lively group gathering, Terracotta Eatery has a perfect option to suit your needs and budget."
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
          name: "Sarah J.",
          role: "Local Resident",
          testimonial: "Terracotta Eatery is my go-to spot in Plattekloof! The food is always fresh, and the staff are incredibly friendly. Highly recommend the salmon!",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-food-restaurant_23-2149269176.jpg",
          imageAlt: "Sarah J.",
        },
        {
          id: "t2",
          name: "Michael D.",
          role: "Food Blogger",
          testimonial: "A true gem in Cape Town's dining scene. Every dish is a work of art, bursting with authentic flavours. The ambiance is perfect for a relaxed evening.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-with-smartphone_23-2149335062.jpg",
          imageAlt: "Michael D.",
        },
        {
          id: "t3",
          name: "Emily R.",
          role: "Tourist from UK",
          testimonial: "We stumbled upon Terracotta Eatery while visiting Cape Town and were absolutely delighted! The service was impeccable, and the steak was cooked to perfection.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-sitting-table_23-2149708125.jpg",
          imageAlt: "Emily R.",
        },
        {
          id: "t4",
          name: "David K.",
          role: "Business Professional",
          testimonial: "Excellent spot for business lunches. The food is consistently high quality, and the online reservation system makes it so convenient. A must-visit!",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-luxury-restaurant_23-2150598415.jpg",
          imageAlt: "David K.",
        },
        {
          id: "t5",
          name: "Jessica L.",
          role: "Family Diner",
          testimonial: "Our family loves coming here! There's something for everyone on the menu, and the kids always enjoy their meals. A wonderful family-friendly restaurant.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-african-american-family-relaxing-while-talking-dining-table_637285-12669.jpg",
          imageAlt: "Jessica L.",
        },
      ]}
      title="What Our Guests Are Saying"
      description="Hear from our valued customers about their memorable experiences at Terracotta Eatery. Your satisfaction is our greatest reward!"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer vegetarian and vegan options?",
          content: "Yes, we have a wide range of vegetarian and several delicious vegan dishes on our menu. Please ask your server for today's specials and any dietary modifications.",
        },
        {
          id: "f2",
          title: "How can I make a reservation?",
          content: "You can easily make a reservation through our website by clicking the 'Reserve Your Table Now' button, or by calling us directly during opening hours.",
        },
        {
          id: "f3",
          title: "Do you cater for allergies and dietary restrictions?",
          content: "Absolutely. Please inform your server about any allergies or dietary restrictions you may have, and our chefs will do their best to accommodate your needs.",
        },
        {
          id: "f4",
          title: "What are your opening hours?",
          content: "We are open Monday to Saturday from 8:00 AM to 10:00 PM, and Sunday from 9:00 AM to 8:00 PM. Public holiday hours may vary, please check our contact page or social media for updates.",
        },
        {
          id: "f5",
          title: "Do you offer takeaway and delivery services?",
          content: "Yes, we offer both takeaway and local delivery. You can place your order directly through our website via the 'Order Online Today' button, or by calling us for pickup.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about our restaurant, menu, reservations, and more."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Visit Us or Get in Touch"
      description="We look forward to welcoming you to Terracotta Eatery. Whether it's a reservation, an inquiry, or just a quick question, feel free to reach out!"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
        },
        {
          name: "date",
          type: "date",
          placeholder: "Preferred Date",
        },
        {
          name: "time",
          type: "time",
          placeholder: "Preferred Time",
        },
        {
          name: "guests",
          type: "number",
          placeholder: "Number of Guests",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message / Special Requests",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/finding-their-desitination-map_53876-24771.jpg"
      imageAlt="Terracotta Eatery location map"
      buttonText="Send Your Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Specials",
              href: "#specials",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "Order Online",
              href: "#",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/burger-disposal-cup-sauce-bottle-french-fries-food-parcel-white-background_23-2147904845.jpg"
      logoText="Terracotta Eatery"
      copyrightText="© 2024 Terracotta Eatery. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
