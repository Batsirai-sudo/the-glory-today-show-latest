import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";

const events = [
  {
    id: "sunday-service",
    title: "Sunday Service",
    subtitle: "WHERE GOD MOVES",
    date: "Every Sunday",
    times: ["9:00 AM", "11:00 AM"],
    location: "Glory Today Church",
    address: "123 Kingdom Ave, Amsterdam, NL",
    category: "Service",
    image: "/One 1600x1200.jpeg",
    description:
      "Join us every Sunday for a powerful time of worship, anointed teaching, and community. Whether you're new to faith or have walked with God for years, there is a place for you here. Come expectant — God moves every week.",
    schedule: [
      { time: "8:45 AM", label: "Doors open & worship music" },
      { time: "9:00 AM", label: "First service begins" },
      { time: "10:15 AM", label: "Service ends / fellowship" },
      { time: "11:00 AM", label: "Second service begins" },
    ],
    speakers: ["Pastor Glory", "The Worship Team"],
    tags: ["#SundayService", "#Worship", "#Faith"],
    free: true,
  },
  {
    id: "wednesday-service",
    title: "Wednesday Power Service",
    subtitle: "MIDWEEK ENCOUNTER",
    date: "Every Wednesday",
    times: ["6:30 PM"],
    location: "Glory Today Church",
    address: "123 Kingdom Ave, Amsterdam, NL",
    category: "Service",
    image: "/Two 1500x500.jpeg",
    description:
      "Recharge mid-week with focused prayer, prophetic teaching, and an atmosphere of faith. Wednesday services are intimate, Spirit-led gatherings designed to keep you full and rooted in God's Word throughout the week.",
    schedule: [
      { time: "6:15 PM", label: "Doors open" },
      { time: "6:30 PM", label: "Service begins" },
      { time: "8:00 PM", label: "Service ends / prayer ministry" },
    ],
    speakers: ["Ministry Team"],
    tags: ["#WednesdayService", "#Prayer", "#HolySpirit"],
    free: true,
  },
  {
    id: "youth-night",
    title: "Youth Night",
    subtitle: "NEXT GENERATION",
    date: "Every Friday",
    times: ["7:00 PM"],
    location: "Glory Today Youth Hall",
    address: "123 Kingdom Ave, Amsterdam, NL",
    category: "Youth",
    image: "/One 1600x1200.jpeg",
    description:
      "A vibrant Friday night gathering for ages 13–25. Expect high-energy worship, real talk, and a genuine move of the Holy Spirit. This isn't church as usual — it's a generation on fire for God.",
    schedule: [
      { time: "6:45 PM", label: "Doors open" },
      { time: "7:00 PM", label: "Worship & games" },
      { time: "8:30 PM", label: "Message & altar call" },
      { time: "9:30 PM", label: "Fellowship" },
    ],
    speakers: ["Youth Leaders"],
    tags: ["#YouthMinistry", "#NextGen", "#FireForGod"],
    free: true,
  },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f7f4ee" }}>
      <Navbar />

      {/* ── Page hero ── */}
      <section
        className="relative flex items-end pt-32 pb-16 px-6 md:px-12"
        style={{
          background: "linear-gradient(160deg, #0d0418 0%, #2a0a36 50%, #602a66 100%)",
          minHeight: "320px",
        }}
      >
        {/* decorative orb */}
        <div
          className="absolute top-10 right-20 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(176,127,192,0.18) 0%, transparent 70%)" }}
        />
        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] mb-3" style={{ color: "#b07fc0" }}>
            All Events & Services
          </p>
          <h1
            className="font-black uppercase leading-none"
            style={{ fontFamily: "var(--font-antonio)", fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}
          >
            What's On
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/50">
            From weekly services to special gatherings — there's always something happening at Glory Today. Find your place and join us.
          </p>
        </div>
      </section>

      {/* ── Event cards ── */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-16 space-y-6">
        {events.map((event) => (
          <Link
            key={event.id}
            href={`/events/${event.id}`}
            className="group flex flex-col md:flex-row overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
            style={{ backgroundColor: "#fff" }}
          >
            {/* Image */}
            <div className="relative md:w-72 flex-shrink-0 h-52 md:h-auto overflow-hidden">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span
                className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded"
                style={{ background: "linear-gradient(135deg, #602a66 0%, #3d0a44 100%)", color: "#fff" }}
              >
                {event.category}
              </span>
            </div>

            {/* Content */}
            <div className="flex-1 p-7 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-2" style={{ color: "#602a66" }}>
                  {event.subtitle}
                </p>
                <h2 className="text-2xl font-black uppercase leading-tight mb-3" style={{ fontFamily: "var(--font-antonio)", color: "#0d0418" }}>
                  {event.title}
                </h2>
                <p className="text-sm text-black/50 leading-relaxed line-clamp-2">{event.description}</p>
              </div>

              {/* Meta row */}
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: "#102E4B" }}>
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {event.date}
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: "#102E4B" }}>
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {event.times.join(" & ")}
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: "#102E4B" }}>
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {event.location}
                </div>
                <span
                  className="ml-auto text-[11px] font-black uppercase tracking-widest px-4 py-1.5 rounded"
                  style={{ background: "rgba(96,42,102,0.08)", color: "#602a66" }}
                >
                  {event.free ? "Free" : "Register"}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
