import { SECTION_CONTENT, TESTIMONIALS } from "@/constants";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const TestimonialsSection = () => {
  return (
    <section className="py-8 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            {SECTION_CONTENT.TESTIMONIALS.TITLE}
          </h2>

          <p className="text-xs md:text-sm text-gray-600 max-w-xl mx-auto">
            {SECTION_CONTENT.TESTIMONIALS.SUBTITLE}
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2">
              {TESTIMONIALS.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="pl-2 md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="h-full hover:shadow-sm transition-shadow duration-200">
                    <CardHeader className="p-3 pb-2">
                      <div className="mb-2">
                        <Quote className="w-5 h-5 text-blue-200" />
                      </div>

                      <p className="text-xs text-gray-700 leading-relaxed">
                        "{testimonial.content}"
                      </p>

                      <div className="pt-2">
                        <span className="text-xs text-blue-600 font-medium">
                          {testimonial.course}
                        </span>
                      </div>

                      {/* Star Rating */}
                      <div className="flex items-center gap-1 pt-2">
                        {Array.from({ length: testimonial.rating }).map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"
                            />
                          ),
                        )}
                      </div>
                    </CardHeader>

                    {/* Student Information */}
                    <CardContent className="px-3 pb-3 pt-1">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src="" alt={testimonial.name} />

                          <AvatarFallback className="bg-gradient-to-br from-blue-100 to-purple-100 text-blue-600 text-[10px] font-semibold">
                            {testimonial.avatar}
                          </AvatarFallback>
                        </Avatar>

                        <div>
                          <h4 className="text-xs font-semibold text-gray-900">
                            {testimonial.name}
                          </h4>

                          <p className="text-[10px] text-gray-500">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
