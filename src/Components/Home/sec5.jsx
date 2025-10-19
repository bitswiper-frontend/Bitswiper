import React from "react";
import { Container, Chip, Card, CardContent, CardActions, Button } from "@mui/material";
import { motion } from "framer-motion";
import { Newspaper, CalendarDays, MapPin, ChevronRight } from "lucide-react";

// ---------------- Mock Content (replace with real data or API) ----------------
const news = [
  { title: "New Hazy IPA Drops Friday!", tag: "Release", date: "Oct 10, 2025", blurb: "Citra + Mosaic double dry-hopped haze bomb with juicy tropical notes." },
  { title: "Gold at HopFest 2025", tag: "Awards", date: "Sep 28, 2025", blurb: "Our Vienna Lager took top honors—thank you, judges and fans!" },
  { title: "Pumpkin Porter Is Back", tag: "Seasonal", date: "Oct 05, 2025", blurb: "Silky roast, pie spices, and vanilla—autumn in a glass." },
];

const events = [
  { title: "Brewery Tour: Extended Hours", date: "Oct 12, 2025", time: "6:00–9:00 PM", place: "Taproom & Cellar", cta: "Book Tour" },
  { title: "Live on the Patio: Hops & Loops", date: "Oct 18, 2025", time: "7:30–10:00 PM", place: "Patio Stage", cta: "RSVP" },
  { title: "Homebrew 101 Workshop", date: "Oct 26, 2025", time: "11:00 AM–1:00 PM", place: "Brew Lab", cta: "Register" },
];

// ---------------- News Ticker ----------------
function NewsTicker() {
  const row = [...news, ...news]; // seamless loop
  return (
    <div className="relative overflow-hidden rounded-3xl border border-amber-200/60 bg-white p-0 shadow-lg">
      <div className="flex items-center gap-2 border-b bg-amber-50 px-4 py-2">
        <Newspaper className="h-5 w-5 text-amber-700" />
        <span className="font-semibold">Brew News</span>
      </div>
      <div className="group relative">
        <motion.div
          className="flex gap-4 px-4 py-3"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {row.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="flex min-w-[22rem] items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50/60 px-4 py-2"
            >
              <Chip label={item.tag} color="warning" size="small" className="!bg-amber-500 !text-white" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{item.title}</p>
                <p className="truncate text-sm text-neutral-600">{item.blurb}</p>
              </div>
              <span className="ml-auto whitespace-nowrap text-xs text-neutral-500">{item.date}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// ---------------- Events Grid ----------------
function EventsGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((e, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: i * 0.08 }}
        >
          <Card className="rounded-3xl shadow-md">
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-amber-700">
                <CalendarDays className="h-5 w-5" />
                <h3 className="truncate text-lg font-bold">{e.title}</h3>
              </div>
              <p className="text-sm text-neutral-700"><strong>{e.date}</strong> · {e.time}</p>
              <p className="flex items-center gap-2 text-sm text-neutral-600"><MapPin className="h-4 w-4" /> {e.place}</p>
            </CardContent>
            <CardActions className="px-4 pb-4">
              <Button variant="contained" color="warning" className="rounded-xl" endIcon={<ChevronRight />}>{e.cta}</Button>
            </CardActions>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

// ---------------- Section Wrapper ----------------
export default function NewsAndEventsSection() {
  return (
    <section id="news-events" className="bg-gradient-to-b from-[#d6f3c9] to-[#d6f3c9] py-6  w-screen">
      <Container maxWidth="lg" className="px-4">
        {/* Heading */}
        <div className="mb-8 text-center">

          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">News & Events</h2>
          <p className="mt-2 text-sm text-neutral-600 md:text-base">Fresh drops, awards, and what's happening at the brewery.</p>
        </div>

        {/* News ticker */}
        <NewsTicker />

        {/* Events */}
        <div className="mt-10" />
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold">Upcoming Events</h3>
        </div>
        <EventsGrid />
      </Container>
    </section>
  );
}

