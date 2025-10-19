// src/Components/Home/TestimonialsCarousel.jsx
import React from "react";
import { Avatar, Rating, Button, Card, CardContent } from "@mui/material";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Aisha K.",
    role: "Food Blogger",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote: "The Hazy IPA is sunshine in a glass—juicy, soft, and irresistible.",
  },
  {
    name: "Rahul M.",
    role: "Event Planner",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote: "They hosted our team night perfectly. Great staff and even better beer.",
  },
  {
    name: "Lena S.",
    role: "Homebrewer",
    avatar:
      "https://images.unsplash.com/photo-1541534401786-2077eed87a72?q=80&w=300&auto=format&fit=crop",
    rating: 4,
    quote: "Loved the Vienna Lager—clean, toasty, so well-balanced.",
  },
  {
    name: "Omar T.",
    role: "Designer",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote: "Taproom vibes are on point. Seasonal drops keep me coming back.",
  },
  {
    name: "Sana P.",
    role: "Photographer",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote: "Pumpkin Porter with vanilla? Chef’s kiss. Autumn captured.",
  },
  {
    name: "Diego V.",
    role: "Bar Manager",
    avatar:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote: "Consistent quality. Their kegs are always the hit of our lineup.",
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = React.useState(0);
  const [perView, setPerView] = React.useState(3);

  React.useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = testimonials.length - perView;

  const prev = () => setCurrent((p) => Math.max(0, p - 1));
  const next = () => setCurrent((p) => Math.min(maxIndex, p + 1));

  return (
    <section className="w-full bg-[#0D542B] py-12 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/20">
            <Quote className="h-6 w-6 text-amber-500" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Testimonials
          </h2>
          <p className="mt-2 text-sm sm:text-base text-white/90">
            What people are saying
          </p>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center">
          {/* Left Arrow */}
          <Button
            onClick={prev}
            disabled={current === 0}
            variant="contained"
            className="!bg-white shadow-md hover:!bg-amber-100 disabled:!opacity-40 absolute left-0 sm:left-2 md:left-4 z-10"
            sx={{
              minWidth: 0,
              width: { xs: 36, sm: 44 },
              height: { xs: 36, sm: 44 },
              borderRadius: "50%",
            }}
          >
            <ChevronLeft className="text-[#0F6537]" size={20} />
          </Button>

          {/* Track */}
          <div className="overflow-hidden w-full px-10 sm:px-16 md:px-20">
            <motion.div
              className="flex gap-4 sm:gap-6 md:gap-8"
              animate={{ x: `-${(100 / perView) * current}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              style={{ width: `${(testimonials.length * 100) / perView}%` }}
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  className="shrink-0 px-2 sm:px-3"
                  style={{ width: `${100 / testimonials.length}%` }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 shadow-sm">
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={t.avatar}
                          alt={t.name}
                          sx={{ width: 44, height: 44 }}
                        />
                        <div>
                          <p className="font-semibold text-sm sm:text-base">
                            {t.name}
                          </p>
                          <p className="text-xs text-neutral-600">{t.role}</p>
                        </div>
                      </div>
                      <Rating value={t.rating} readOnly size="small" />
                    </div>
                    <Card className="rounded-2xl bg-white shadow-md mt-3 flex-1">
                      <CardContent className="p-4 sm:p-5">
                        <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-800">
                          “{t.quote}”
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Arrow */}
          <Button
            onClick={next}
            disabled={current >= maxIndex}
            variant="contained"
            className="!bg-white shadow-md hover:!bg-amber-100 disabled:!opacity-40 absolute right-0 sm:right-2 md:right-4 z-10"
            sx={{
              minWidth: 0,
              width: { xs: 36, sm: 44 },
              height: { xs: 36, sm: 44 },
              borderRadius: "50%",
            }}
          >
            <ChevronRight className="text-[#0F6537]" size={20} />
          </Button>
        </div>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${i === current ? "bg-amber-500 w-6" : "bg-neutral-300"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
