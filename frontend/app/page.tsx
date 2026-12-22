import CategorySection from "@/components/CategorySection";
import CourseCard from "@/components/CourseCard";
import FeaturedCourse from "@/components/FeaturedCourse";
import HeroSection from "@/components/HeroSection";
import TestimonialSection from "@/components/TestimonialSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <CourseCard />
      <FeaturedCourse />
      <TestimonialSection />
    </>
  );
}
