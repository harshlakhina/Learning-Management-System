import { HERO_STATS, SECTION_CONTENT } from "@/constants";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight, Play, Star } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-pink-50 py-14 lg:py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #3b82f6 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            {SECTION_CONTENT.HERO.TITLE_START}{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {SECTION_CONTENT.HERO.TITLE_HIGHLIGHT}
            </span>
            <br />
            {SECTION_CONTENT.HERO.TITLE_END}
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-gray-600">
            {SECTION_CONTENT.HERO.DESCRIPTION}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            {/* Explore Courses */}
            <Button
              asChild
              size="lg"
              className="h-11 px-6 text-sm group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            >
              <Link href="/courses">
                {SECTION_CONTENT.HERO.CTA_EXPLORE}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </Button>

            {/* Get Started */}
            <Button
              variant="outline"
              asChild
              size="lg"
              className="h-11 px-6 text-sm group bg-white border-gray-200 text-gray-900 hover:bg-gray-50"
            >
              <Link href="/signup">
                <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
                {SECTION_CONTENT.HERO.CTA_GET_STARTED}
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-8 mt-16 mb-12 max-w-3xl mx-auto">
        {HERO_STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center text-center"
          >
            <stat.icon className="w-7 h-7 text-blue-600 mb-2" />

            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>

            <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Social Proof */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10 text-gray-500">
        {/* Learner Count */}
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-blue-100 to-purple-100"
              >
                <span className="text-xs">👤</span>
              </div>
            ))}
          </div>

          <span className="text-sm">{SECTION_CONTENT.HERO.LEARNER_COUNT}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>

          <span className="text-sm">{SECTION_CONTENT.HERO.RATING}</span>
        </div>
      </div>

      {/* Decorative Background Elements */}

      <div className="absolute top-20 left-20 w-20 h-20 bg-blue-100 rounded-full opacity-20 animate-pulse"></div>

      <div className="absolute top-40 right-20 w-16 h-16 bg-purple-100 rounded-full opacity-20 animate-pulse delay-1000"></div>

      <div className="absolute bottom-20 left-20 w-12 h-12 bg-yellow-100 rounded-full opacity-20 animate-pulse delay-2000"></div>
    </section>
  );
};

export default HeroSection;
