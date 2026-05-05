import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";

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
    descriptionFull:
      "Sunday Service is the heartbeat of Glory Today Church. Each week we gather in two sessions — 9:00 AM and 11:00 AM — to worship, pray, hear the Word, and encounter the living God together.\n\nExpect anointed praise and worship, Spirit-led preaching, and a warm community that will make you feel at home. Whether you're visiting for the first time or you've been part of the family for years, you are welcome here.\n\nAfter service, stay for refreshments and fellowship in the foyer. Our teams are available to pray with you, answer questions, and help you connect.",
    schedule: [
      { time: "8:45 AM", label: "Doors open & worship music" },
      { time: "9:00 AM", label: "First service begins" },
      { time: "10:15 AM", label: "Service ends / fellowship" },
      { time: "11:00 AM", label: "Second service begins" },
      { time: "12:30 PM", label: "Service ends" },
    ],
    speakers: ["Pastor Glory", "The Worship Team", "Prayer Ministry Team"],
    tags: ["#SundayService", "#Worship", "#Faith"],
    free: true,
    ctaLabel: "Plan Your Visit",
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
      "Recharge mid-week with focused prayer, prophetic teaching, and an atmosphere of faith.",
    descriptionFull:
      "Wednesday Power Service is a mid-week reset designed to keep you spiritually strong between Sundays. These gatherings are intimate, focused, and full of the Holy Spirit.\n\nExpect targeted teaching from the Word, intercession, and times of prophetic ministry. We believe mid-week church is not optional — it's fuel for the week ahead.\n\nCome as you are, bring a friend, and leave filled.",
    schedule: [
      { time: "6:15 PM", label: "Doors open" },
      { time: "6:30 PM", label: "Service begins" },
      { time: "7:45 PM", label: "Message & prayer time" },
      { time: "8:00 PM", label: "Service ends / prayer ministry available" },
    ],
    speakers: ["Ministry Team", "Guest Speakers (rotating)"],
    tags: ["#WednesdayService", "#Prayer", "#HolySpirit"],
    free: true,
    ctaLabel: "Join Us Wednesday",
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
      "A vibrant Friday night gathering for ages 13–25. Expect high-energy worship, real talk, and a genuine move of the Holy Spirit.",
    descriptionFull:
      "Youth Night is where the next generation encounters God — raw, real, and unfiltered. Every Friday night, young people aged 13–25 gather for worship that hits different, messages that speak to real life, and a community that actually cares.\n\nThis is not your average youth group. We believe young people can carry the full weight of the Holy Spirit, move in the gifts, and change their generation.\n\nBring your friends. Come ready. Leave transformed.",
    schedule: [
      { time: "6:45 PM", label: "Doors open" },
      { time: "7:00 PM", label: "Worship & community games" },
      { time: "7:45 PM", label: "Message" },
      { time: "8:30 PM", label: "Altar call & prayer" },
      { time: "9:30 PM", label: "Fellowship" },
    ],
    speakers: ["Youth Leaders", "Special Guest Ministers"],
    tags: ["#YouthMinistry", "#NextGen", "#FireForGod"],
    free: true,
    ctaLabel: "Join Youth Night",
  },
];

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) notFound();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f7f4ee" }}>
      <Navbar />

      {/* ── Hero ── */}
      <div className="relative pt-[88px]" style={{ minHeight: "480px" }}>
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          priority
        />
        {/* dark overlay */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.72) 100%)" }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 flex flex-col justify-end pb-14" style={{ minHeight: "480px" }}>
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[11px] text-white/40 uppercase tracking-widest mb-6">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/events" className="hover:text-white/70 transition-colors">Events</Link>
            <span>/</span>
            <span className="text-white/60">{event.title}</span>
          </div>

          <span
            className="self-start text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded mb-4"
            style={{ background: "linear-gradient(135deg, #602a66 0%, #3d0a44 100%)", color: "#fff" }}
          >
            {event.category}
          </span>
          <h1
            className="font-black uppercase leading-none text-white mb-4"
            style={{ fontFamily: "var(--font-antonio)", fontSize: "clamp(2.2rem, 5vw, 4.5rem)" }}
          >
            {event.title}
          </h1>
          <p className="text-white/60 text-sm max-w-xl">{event.subtitle}</p>
        </div>
      </div>

      {/* ── Info bar ── */}
      <div className="bg-white border-b border-black/5 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-5 flex flex-wrap gap-6">
          {[
            { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", label: "Date", value: event.date },
            { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", label: "Time", value: event.times.join(" & ") },
            { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z", label: "Location", value: event.location },
            { icon: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z", label: "Admission", value: event.free ? "Free — All Welcome" : "Registration Required" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(96,42,102,0.1)" }}>
                <svg className="w-4 h-4" fill="none" stroke="#602a66" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon} />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest" style={{ color: "#602a66" }}>{item.label}</p>
                <p className="text-[13px] font-semibold" style={{ color: "#0d0418" }}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main content + sidebar ── */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-14 flex flex-col lg:flex-row gap-10">

        {/* ── Left: content ── */}
        <div className="flex-1 min-w-0 space-y-10">

          {/* About */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-3" style={{ color: "#602a66" }}>About the Event</p>
            <h2 className="text-2xl font-black uppercase mb-5" style={{ fontFamily: "var(--font-antonio)", color: "#0d0418" }}>
              What to Expect
            </h2>
            <div className="space-y-4">
              {event.descriptionFull.split("\n\n").map((para, i) => (
                <p key={i} className="text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.6)" }}>{para}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {event.tags.map((tag) => (
                <span key={tag} className="text-[11px] font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: "rgba(96,42,102,0.08)", color: "#602a66" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Schedule */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-3" style={{ color: "#602a66" }}>Programme</p>
            <h2 className="text-2xl font-black uppercase mb-6" style={{ fontFamily: "var(--font-antonio)", color: "#0d0418" }}>
              Schedule
            </h2>
            <ol className="space-y-0">
              {event.schedule.map((item, i) => (
                <li key={i} className="flex gap-5 group">
                  {/* timeline */}
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: i === 0 ? "#602a66" : "rgba(96,42,102,0.25)" }} />
                    {i < event.schedule.length - 1 && <div className="w-px flex-1 my-1" style={{ backgroundColor: "rgba(96,42,102,0.15)" }} />}
                  </div>
                  <div className="pb-6">
                    <p className="text-[11px] font-black uppercase tracking-widest" style={{ color: "#602a66" }}>{item.time}</p>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: "#0d0418" }}>{item.label}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Hosts */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-3" style={{ color: "#602a66" }}>Who's Leading</p>
            <h2 className="text-2xl font-black uppercase mb-6" style={{ fontFamily: "var(--font-antonio)", color: "#0d0418" }}>
              Speakers & Hosts
            </h2>
            <div className="flex flex-wrap gap-3">
              {event.speakers.map((speaker) => (
                <div key={speaker} className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ backgroundColor: "#f7f4ee" }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm text-white" style={{ background: "linear-gradient(135deg, #602a66 0%, #3d0a44 100%)" }}>
                    {speaker[0]}
                  </div>
                  <span className="text-sm font-semibold" style={{ color: "#0d0418" }}>{speaker}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: sidebar ── */}
        <div className="lg:w-80 flex-shrink-0 space-y-6">

          {/* CTA card */}
          <div
            className="rounded-2xl p-7 text-white overflow-hidden relative"
            style={{ background: "linear-gradient(160deg, #3d0a44 0%, #602a66 60%, #7b3587 100%)" }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-15 pointer-events-none" style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
            <p className="text-[10px] font-black uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>
              {event.free ? "Free Admission" : "Register Now"}
            </p>
            <h3 className="text-xl font-black uppercase leading-tight mb-4" style={{ fontFamily: "var(--font-antonio)" }}>
              Join Us
            </h3>
            <p className="text-xs text-white/60 mb-6 leading-relaxed">
              {event.free
                ? "No registration needed — just show up. Bring a friend, bring your family."
                : "Secure your spot today. Space is limited."}
            </p>
            <a
              href="#register"
              className="block w-full text-center py-3 rounded-lg text-sm font-black uppercase tracking-widest transition-all hover:brightness-90"
              style={{ backgroundColor: "#fff", color: "#602a66" }}
            >
              {event.ctaLabel}
            </a>
          </div>

          {/* Location card */}
          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-3" style={{ color: "#602a66" }}>Venue</p>
            <h3 className="text-base font-black uppercase mb-1" style={{ fontFamily: "var(--font-antonio)", color: "#0d0418" }}>
              {event.location}
            </h3>
            <p className="text-xs text-black/40 mb-5">{event.address}</p>
            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden h-40 flex items-center justify-center" style={{ backgroundColor: "#f7f4ee" }}>
              <div className="text-center">
                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="#602a66" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-[11px] font-semibold" style={{ color: "#602a66" }}>View on Maps</p>
              </div>
            </div>
          </div>

          {/* Share */}
          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] mb-4" style={{ color: "#602a66" }}>Share</p>
            <div className="flex gap-3">
              {[
                { label: "Facebook", color: "#1877F2" },
                { label: "Twitter", color: "#1DA1F2" },
                { label: "WhatsApp", color: "#25D366" },
              ].map((s) => (
                <button
                  key={s.label}
                  className="flex-1 py-2.5 rounded-lg text-white text-[11px] font-black uppercase tracking-wide transition-opacity hover:opacity-80"
                  style={{ backgroundColor: s.color }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Back link */}
          <Link
            href="/events"
            className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest transition-colors hover:opacity-70"
            style={{ color: "#602a66" }}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            All Events
          </Link>
        </div>
      </div>
    </div>
  );
}
