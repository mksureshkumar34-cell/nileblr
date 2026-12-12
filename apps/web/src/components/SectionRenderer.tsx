import type { Section } from "@/lib/api";
import HeroSection from "./sections/HeroSection";
import RichTextSection from "./sections/RichTextSection";
import CTASection from "./sections/CTASection";
import FeatureStripSection from "./sections/FeatureStripSection";
import StatsSection from "./sections/StatsSection";
import LogoGridSection from "./sections/LogoGridSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import GallerySection from "./sections/GallerySection";
import FaqSection from "./sections/FaqSection";
import LanguageGridSection from "./sections/LanguageGridSection";
import CourseGridSection from "./sections/CourseGridSection";
import VideoSection from "./sections/VideoSection";
import ContactSection from "./sections/ContactSection";
import AccordionSection from "./sections/AccordionSection";

export default function SectionRenderer({
  section,
  page
}: {
  section: Section;
  page?: any;
}) {
  if (section.visible === false) return null;
  switch (section.type) {
    case "hero":
      return <HeroSection section={section} />;
    case "featureStrip":
      return <FeatureStripSection section={section} />;
    case "richText":
      return <RichTextSection section={section} />;
    case "cta":
      return <CTASection section={section} />;
    case "statistics":
    case "stats":
      return <StatsSection section={section} page={page} />;
    case "logoGrid":
      return <LogoGridSection section={section} />;
    case "testimonials":
      return <TestimonialsSection section={section} />;
    case "gallery":
      return <GallerySection section={section} />;
    case "faq":
      return <FaqSection section={section} />;
    case "languageGrid":
      return <LanguageGridSection section={section} />;
    case "courseGrid":
      return <CourseGridSection section={section} />;
    case "video":
      return <VideoSection section={section} />;
    case "contact":
      return <ContactSection section={section} />;
    case "accordion":
      return <AccordionSection section={section} />;
    default:
      return <RichTextSection section={section} />;
  }
}