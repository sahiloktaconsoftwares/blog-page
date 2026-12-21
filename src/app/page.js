"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import Logo from "@/components/Logo";
import { useRouter } from "next/navigation";
import { articles, categories } from "@/data/articles";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Clock3,
  CalendarDays,
  Sparkles,
  ChevronRight,
  X,
  Menu,
  Bookmark,
  TrendingUp,
  Zap,
  Code2,
  BrainCircuit,
  Cloud,
  Smartphone,
  Mail,
  Check,
} from "lucide-react";



const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const topics = [
  {
    name: "Artificial Intelligence",
    desc: "Smarter systems. Better decisions.",
    icon: BrainCircuit,
    cat: "AI & Machine Learning",
    n: "01",
  },
  {
    name: "Web Development",
    desc: "Engineering tomorrow's web.",
    icon: Code2,
    cat: "Web Development",
    n: "02",
  },
  {
    name: "Cloud & DevOps",
    desc: "Build. Deploy. Scale.",
    icon: Cloud,
    cat: "Cloud & DevOps",
    n: "03",
  },
  {
    name: "Mobile Innovation",
    desc: "Experiences beyond the screen.",
    icon: Smartphone,
    cat: "Mobile Apps",
    n: "04",
  },
];

const socials = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
    mark: "◎",
    color: "#ce31a4",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
    mark: "f",
    color: "#1877F2",
  },
  {
    name: "X",
    url: "https://x.com/",
    mark: "𝕏",
    color: "#222222",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
    mark: "in",
    color: "#0A66C2",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/",
    mark: "WA",
    color: "#25D366",
  },
];

const fontStyles = [
  {
    family: "Arial, sans-serif",
    weight: 900,
    color: "#3197ce",
    italic: false,
  },
  {
    family: "Georgia, serif",
    weight: 700,
    color: "#ce31a4",
    italic: true,
  },
  {
    family: "'Trebuchet MS', sans-serif",
    weight: 800,
    color: "#557bd0",
    italic: false,
  },
  {
    family: "Georgia, serif",
    weight: 400,
    color: "#14283d",
    italic: true,
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All Insights");
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [saved, setSaved] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ideaIndex, setIdeaIndex] = useState(0);
  const router = useRouter();

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const categoryMatch =
        activeCategory === "All Insights" ||
        article.category === activeCategory;

      const term = search.toLowerCase();

      const searchMatch =
        article.title.toLowerCase().includes(term) ||
        article.excerpt.toLowerCase().includes(term) ||
        article.category.toLowerCase().includes(term);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const featured = articles[0];

  const nonFeatured = filteredArticles.filter(
    (article) => article.id !== featured.id
  );

  const visibleArticles = nonFeatured.slice(0, visibleCount);

  const toggleSave = (id) => {
    setSaved((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim() || !email.includes("@")) return;

    setSubscribed(true);
    setEmail("");
  };

  const openArticle = (article) => {
    router.push(`/blog/${article.slug}`);
  };

  const selectCategory = (category) => {
    setActiveCategory(category);
    setVisibleCount(6);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setIdeaIndex((prev) => (prev + 1) % fontStyles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f5f9fd] font-sans text-[#14283d]">
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-32 -z-10 h-96 w-96 rounded-full bg-[#3197ce]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 top-[650px] -z-10 h-[450px] w-[450px] rounded-full bg-[#ce31a4]/10 blur-[120px]" />

      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025] [background-image:linear-gradient(#14283d_1px,transparent_1px),linear-gradient(90deg,#14283d_1px,transparent_1px)] [background-size:42px_42px]" />

      <SocialNavigation />

      {/* NAVIGATION */}
      <nav className="relative z-40 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-5 px-5 py-5 md:px-10 xl:px-16">
        <Logo />

        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute left-4 right-4 top-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-5 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <a
            href="/"
            className="text-sm font-semibold text-slate-600 transition hover:text-[#3197ce]"
          >
            Home
          </a>

          <a
            href="/about"
            className="text-sm font-semibold text-slate-600 transition hover:text-[#3197ce]"
          >
            About
          </a>

          <a
            href="/services"
            className="text-sm font-semibold text-slate-600 transition hover:text-[#3197ce]"
          >
            Services
          </a>

          <a href="/blog" className="text-sm font-medium text-[#3197ce]">
            Insights
          </a>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-[#14283d] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3197ce] sm:inline-flex"
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <button
            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>


      {/* Oktacon Technology News Ticker */}
      <div className="relative z-20 overflow-hidden border-y border-[#3197ce]/15 bg-[#eaf4fc]">

        {/* Left Label */}
        <div className="absolute left-0 top-0 z-10 flex h-full items-center gap-2 bg-gradient-to-r from-[#eaf4fc] via-[#eaf4fc] to-transparent py-2 pl-4 pr-10 sm:pl-7">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ce31a4] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ce31a4]" />
          </span>

          <span className="whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#14283d] sm:text-xs">
            Trending Now
          </span>
        </div>

        {/* Moving Content */}
        <div className="group flex overflow-hidden py-3">

          <div className="flex w-max shrink-0 animate-[oktaconTicker_35s_linear_infinite] items-center group-hover:[animation-play-state:paused]">

            {[1, 2].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center"
                aria-hidden={copy === 2 ? true : undefined}
              >
                {[
                  "AI & Machine Learning – Shaping the Future",
                  "Building Smarter Digital Experiences",
                  "Next-Generation Web Development",
                  "Cloud Innovation & Digital Transformation",
                  "Technology That Moves Businesses Forward",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex shrink-0 items-center gap-4 px-7"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#3197ce]" />

                    <span className="whitespace-nowrap text-xs font-semibold tracking-wide text-[#14283d] transition-colors hover:text-[#ce31a4] sm:text-sm">
                      {item}
                    </span>

                    <span className="text-sm font-bold text-[#ce31a4]">
                      ✦
                    </span>
                  </div>
                ))}
              </div>
            ))}

          </div>
        </div>

        {/* Right Gradient */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-[#eaf4fc] to-transparent sm:w-14" />

      </div>


      <AnimatePresence mode="wait">
        {selectedArticle ? (
          <motion.section
            key="article"
            className="mx-auto max-w-5xl px-5 pb-24 pt-10 md:px-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 25 }}
          >
            <button
              onClick={() => setSelectedArticle(null)}
              className="mb-10 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-[#3197ce] hover:text-[#3197ce]"
            >
              <ArrowRight className="rotate-180" size={17} />
              Back to insights
            </button>

            <div className="mb-8">
              <span className="inline-flex rounded-full bg-[#3197ce]/10 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#3197ce]">
                {selectedArticle.category}
              </span>

              <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.025em] text-[#14283d] md:text-6xl">
                {selectedArticle.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-500">
                {selectedArticle.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-500">
                <time
                  dateTime={selectedArticle.dateISO}
                  className="flex items-center gap-2"
                >
                  <CalendarDays size={15} />
                  {selectedArticle.date}
                </time>

                <span className="flex items-center gap-2">
                  <Clock3 size={15} />
                  {selectedArticle.read}
                </span>

                <span>{selectedArticle.author}</span>
              </div>
            </div>

              <img
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt || selectedArticle.title}
                width={selectedArticle.imageWidth || 1200}
                height={selectedArticle.imageHeight || 800}
                fetchPriority="high"
                decoding="async"
                className="max-h-[520px] w-full rounded-[28px] object-cover shadow-xl"
              />

            <div className="mx-auto max-w-3xl py-12 text-lg leading-9 text-slate-600">
              <p>{selectedArticle.content}</p>

              <h2 className="mb-4 mt-4 text-3xl font-semibold text-[#14283d]">
                Why does this matter?
              </h2>

              <p>
                Technology continues to evolve, creating new opportunities for
                businesses to improve operations and customer experiences.
                Understanding these changes is an important step towards
                building future-ready digital products.
              </p>

              <h2 className="mb-4 mt-4 text-3xl font-semibold text-[#14283d]">
                Building for the future
              </h2>

              <p>
                The right technology strategy combines innovation, usability,
                performance and scalability. At Oktacon, we believe in creating
                solutions that solve real business challenges.
              </p>

              <div className="mt-4 rounded-3xl bg-gradient-to-br from-[#3197ce] to-[#ce31a4] p-8 text-white shadow-xl md:p-10">
                <Sparkles size={28} />

                <h3 className="mt-5 text-2xl font-semibold">
                  Have an idea? Let's build something innovative.
                </h3>

                <a
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#14283d] transition hover:-translate-y-1"
                >
                  Talk to our team <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.div
            key="listing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* HERO */}
            <section className="relative isolate mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-5 overflow-hidden px-5 py-10 md:px-10 lg:grid-cols-[1.05fr_.95fr] lg:py-12 xl:px-16">
              {/* HERO BACKGROUND IMAGE */}
              <div
                className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-[0.10]"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=2000&q=85')",
                }}
              />

              <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#f5f9fd]/95 via-[#f5f9fd]/85 to-white/75" />

              <div className="pointer-events-none absolute right-0 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#3197ce]/10 blur-[100px]" />

              <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-[300px] w-[300px] rounded-full bg-[#ce31a4]/10 blur-[100px]" />

              <div className="relative z-10">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.12 },
                    },
                  }}
                >
                  <motion.div
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 18,
                        filter: "blur(12px)",
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 1,
                          ease: "easeOut",
                        },
                      },
                    }}
                    initial="hidden"
                    animate="visible"
                    className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#3197ce]/20 bg-white/80 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#3197ce] shadow-sm"
                  >
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#ce31a4]" />
                    THE OKTACON BLOG HUB
                  </motion.div>

                  <motion.h1
                    variants={fadeUp}
                    className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#14283d] sm:text-6xl lg:text-7xl xl:text-[82px]"
                  >
                    Ideas that shape
                    <span className="block">
                      what's{" "}
                      <span className="relative inline-grid align-baseline">
                        <span
                          className="invisible col-start-1 row-start-1"
                          aria-hidden="true"
                        >
                          next.
                        </span>

                        <AnimatePresence mode="wait">
                          <motion.span
                            key={ideaIndex}
                            initial={{
                              opacity: 0,
                              y: 10,
                              filter: "blur(8px)",
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                              filter: "blur(0px)",
                            }}
                            exit={{
                              opacity: 0,
                              y: -10,
                              filter: "blur(8px)",
                            }}
                            transition={{
                              duration: 0.65,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              fontFamily: fontStyles[ideaIndex].family,
                              fontWeight: fontStyles[ideaIndex].weight,
                              color: fontStyles[ideaIndex].color,
                              fontStyle: fontStyles[ideaIndex].italic
                                ? "italic"
                                : "normal",
                            }}
                            className="col-start-1 row-start-1 inline-block"
                          >
                            next.
                          </motion.span>
                        </AnimatePresence>
                      </span>
                    </span>
                  </motion.h1>

                  <motion.p
                    variants={fadeUp}
                    className="mt-5 max-w-xl text-base leading-8 text-slate-500 md:text-lg"
                  >
                    Explore fresh perspectives, technology trends and practical
                    insights that help businesses innovate, build and grow in a
                    digital-first world.
                  </motion.p>

                  <motion.div
                    variants={fadeUp}
                    className="mt-4 flex flex-wrap items-center gap-5"
                  >
                    <a
                      href="#latest"
                      className="group inline-flex items-center gap-3 rounded-full bg-[#3197ce] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-[#3197ce]/25 transition hover:-translate-y-1 hover:bg-[#267eae]"
                    >
                      Explore insights
                      <ChevronRight
                        size={18}
                        className="transition group-hover:translate-x-1"
                      />
                    </a>

                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                      <span className="h-2 w-2 rounded-full bg-[#ce31a4]" />
                      Ideas. Innovation. Impact.
                    </span>
                  </motion.div>
                </motion.div>
              </div>

              {/* RESPONSIVE HERO VISUAL */}
              <motion.div
                className="relative mx-auto flex h-[390px] w-full max-w-[570px] items-center justify-center overflow-visible sm:h-[470px] md:h-[520px] lg:h-[540px]"
                initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <motion.div
                  className="absolute left-1/2 top-1/2 aspect-square w-[75%] max-w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#3197ce]/40"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <motion.div
                  className="absolute left-1/2 top-1/2 aspect-square w-[57%] max-w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ce31a4]/30"
                  animate={{ rotate: -360, scale: [1, 1.04, 1] }}
                  transition={{
                    rotate: {
                      duration: 35,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    scale: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                />

                <motion.div
                  className="absolute left-1/2 top-1/2 z-20 flex aspect-square w-[25%] max-w-44 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[25px] bg-gradient-to-br from-[#3197ce] to-[#ce31a4] text-white shadow-2xl shadow-[#3197ce]/40 sm:rounded-[35px]"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 3, -3, 0],
                    boxShadow: [
                      "0 15px 40px rgba(49,151,206,0.25)",
                      "0 25px 65px rgba(206,49,164,0.35)",
                      "0 15px 40px rgba(49,151,206,0.25)",
                    ],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{ scale: 1.08 }}
                >
                  <BrainCircuit
                    className="h-[55%] w-[55%]"
                    strokeWidth={1.1}
                  />

                  <motion.div
                    className="absolute -inset-3 -z-10 rounded-[35px] bg-gradient-to-r from-[#3197ce]/40 to-[#ce31a4]/40 blur-xl"
                    animate={{
                      opacity: [0.3, 0.8, 0.3],
                      scale: [0.9, 1.15, 0.9],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </motion.div>

                <motion.div
                  className="absolute left-[1%] top-[12%] z-30 w-[34%] max-w-48 sm:left-[2%] sm:top-[10%]"
                  animate={{ y: [0, -14, 0], rotate: [-6, -3, -6] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{ scale: 1.08, rotate: 0 }}
                >
                  <HeroImage
                    className="w-full"
                    image="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500"
                    label="AI INNOVATION"
                  />
                </motion.div>

                <motion.div
                  className="absolute right-[1%] top-[15%] z-30 w-[34%] max-w-48 sm:right-[2%] sm:top-[12%]"
                  animate={{ y: [0, 14, 0], rotate: [6, 9, 6] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  whileHover={{ scale: 1.08, rotate: 0 }}
                >
                  <HeroImage
                    className="w-full"
                    image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500"
                    label="DEVELOPMENT"
                  />
                </motion.div>

                <motion.div
                  className="absolute bottom-[20%] left-1/2 z-30 w-[36%] max-w-52 -translate-x-1/2 sm:bottom-[30%] sm:w-[40%] md:bottom-[20%] lg:bottom-[18%]"
                  animate={{ y: [0, -15, 0], rotate: [2, -2, 2] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  whileHover={{ scale: 1.08, rotate: 0 }}
                >
                  <HeroImage
                    className="w-full"
                    image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500"
                    label="CLOUD TECHNOLOGY"
                  />
                </motion.div>

                <motion.div
                  className="absolute left-0 top-[49%] z-40 hidden items-center gap-2 rounded-xl border border-[#3197ce]/20 bg-white/95 px-3 py-2 text-xs font-medium text-[#3197ce] shadow-xl md:flex lg:px-4 lg:py-3 lg:text-sm"
                  animate={{ x: [0, -8, 0], y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Zap size={17} />
                  Innovation
                </motion.div>

                <motion.div
                  className="absolute right-0 top-[53%] z-40 hidden items-center gap-2 rounded-xl border border-[#ce31a4]/20 bg-white/95 px-3 py-2 text-xs font-medium text-[#ce31a4] shadow-xl md:flex lg:px-4 lg:py-3 lg:text-sm"
                  animate={{ x: [0, 8, 0], y: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity }}
                >
                  <Code2 size={17} />
                  Technology
                </motion.div>

                <motion.div
                  className="absolute left-[18%] top-[27%] h-2 w-2 rounded-full bg-[#3197ce] shadow-lg shadow-[#3197ce]/50 sm:h-3 sm:w-3"
                  animate={{
                    scale: [1, 1.8, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                <motion.div
                  className="absolute bottom-[25%] right-[18%] h-2.5 w-2.5 rounded-full bg-[#ce31a4] shadow-lg shadow-[#ce31a4]/50 sm:h-4 sm:w-4"
                  animate={{
                    scale: [1, 1.7, 1],
                    opacity: [0.4, 1, 0.4],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
              </motion.div>
            </section>

            {/* FEATURED STORY */}
            <section
              className="relative isolate mx-auto max-w-[1440px] overflow-hidden px-5 py-12 md:px-10 xl:px-16 " 
              style={{
                backgroundImage:
                  "linear-gradient(rgba(245,249,253,0.91), rgba(245,249,253,0.45                    )), url('https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1600&q=85')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "24px"
              }}
            >
              <SectionHeading
                kicker="HANDPICKED FOR YOU"
                title="Featured"
                accent="story."
                index="01 — 04"
              />

              <motion.div
                className="mt-4 grid gap-5 lg:grid-cols-[1.65fr_1fr]"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.12 },
                  },
                }}
              >
                <motion.article
                  variants={fadeUp}
                  onClick={() => openArticle(featured)}
                  whileHover={{ y: -7 }}
                  className="group relative min-h-[480px] cursor-pointer overflow-hidden rounded-[28px] bg-[#14283d] shadow-xl"
                >
                <img
                  src={featured.image}
                  alt={featured.imageAlt || featured.title}
                  width={featured.imageWidth || 1200}
                  height={featured.imageHeight || 800}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#091827] via-[#091827]/55 to-transparent" />

                  <span className="absolute left-6 top-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
                    <Sparkles size={13} />
                    FEATURED INSIGHT
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-9">
                    <span className="rounded-full bg-[#3197ce] px-3 py-2 text-xs font-medium text-white">
                      {featured.category}
                    </span>

                    <h3 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
                      {featured.title}
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75">
                      {featured.excerpt}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-5 text-sm font-semibold text-white">
                      <span className="flex items-center gap-2">
                        <Clock3 size={14} />
                        {featured.read}
                      </span>

                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#3197ce] transition group-hover:bg-[#ce31a4] group-hover:text-white">
                        <ArrowUpRight />
                      </span>
                    </div>
                  </div>
                </motion.article>

                <motion.div
                  variants={fadeUp}
                  className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1"
                >
                  <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#3197ce] to-[#267eae] p-5 text-white shadow-lg">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                      <TrendingUp size={25} />
                    </div>

                    <span className="mt-5 block text-xs font-semibold tracking-[0.2em] text-white/70">
                      OUR FOCUS
                    </span>

                    <h3 className="mt-3 text-4xl font-semibold leading-tight">
                      Think. Build.
                      <br />
                      <span className="text-[#ffe0f6]">Innovate.</span>
                    </h3>

                    <p className="mt-4 max-w-xs text-sm leading-6 text-white/80">
                      Ideas and technology for a smarter digital future.
                    </p>

                    <span className="absolute -bottom-16 -right-5 text-[220px] font-semibold leading-none text-white/[0.08]">
                      O
                    </span>
                  </div>

                  <div
                    onClick={() => openArticle(articles[1])}
                    className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#ce31a4]">
                        02 / DEVELOPMENT
                      </span>

                      <ArrowUpRight className="text-[#3197ce] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold leading-snug text-[#14283d]">
                      Building digital experiences that matter.
                    </h3>

                    <span className="mt-5 text-sm font-medium text-[#3197ce]">
                      Explore story →
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </section>

            {/* LATEST INSIGHTS */}
            <section
              id="latest"
              className="relative isolate mx-auto max-w-[1440px] scroll-mt-8 overflow-hidden px-5 py-10 md:px-10 xl:px-16"
            >
              <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=2000&q=85"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover opacity-[0.07]"
                />

                <div className="absolute inset-0 bg-gradient-to-br from-[#f5f9fd]/95 via-white/90 to-[#f5f9fd]/95" />

                <div className="absolute -left-32 top-32 h-80 w-80 rounded-full bg-[#3197ce]/10 blur-[110px]" />

                <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#ce31a4]/10 blur-[110px]" />
              </div>

              <SectionHeading
                kicker="EXPLORE OUR THINKING"
                title="Latest"
                accent="insights."
                description="Discover ideas, trends and knowledge worth exploring."
              />

              <div className="mt-4 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => selectCategory(category)}
                      className={`rounded-full px-4 py-3 text-xs font-medium transition sm:text-sm ${
                        activeCategory === category
                          ? "bg-[#3197ce] text-white shadow-lg shadow-[#3197ce]/20"
                          : "border border-slate-200 bg-white text-slate-500 hover:border-[#3197ce] hover:text-[#3197ce]"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="flex min-w-0 items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm xl:w-[290px]">
                  <Search size={17} className="shrink-0 text-[#3197ce]" />

                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search insights..."
                    className="w-full bg-transparent text-sm text-[#14283d] outline-none placeholder:text-slate-400"
                  />

                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                      className="text-slate-400 hover:text-[#ce31a4]"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="text-sm text-slate-500">
                  Showing{" "}
                  <strong className="text-[#14283d]">
                    {visibleArticles.length}
                  </strong>{" "}
                  insights
                </span>

                <span className="text-xs font-semibold tracking-widest text-[#3197ce]">
                  {filteredArticles.length.toString().padStart(2, "0")} ARTICLES
                </span>
              </div>

              <motion.div layout className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {visibleArticles.map((article) => (
                    <motion.article
                      layout
                      key={article.id}
                      initial={{ opacity: 0, y: 35, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.4 }}
                      whileHover={{ y: -7 }}
                      className="group overflow-hidden rounded-[25px] border border-slate-200/80 bg-white shadow-sm transition hover:shadow-xl"
                    >
                      <div
                        className="relative h-56 cursor-pointer overflow-hidden"
                        onClick={() => openArticle(article)}
                      >

                      <img
                        src={article.image}
                        alt={article.imageAlt || article.title}
                        width={article.imageWidth || 1200}
                        height={article.imageHeight || 800}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#14283d]/40 to-transparent" />

                        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-2 text-[11px] font-semibold text-[#3197ce] backdrop-blur">
                          {article.category}
                        </span>

                        <button
                          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-lg backdrop-blur transition ${
                            saved.includes(article.id)
                              ? "bg-[#ce31a4] text-white"
                              : "bg-white/90 text-slate-600 hover:text-[#ce31a4]"
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSave(article.id);
                          }}
                          aria-label="Save article"
                        >
                          <Bookmark
                            size={17}
                            fill={
                              saved.includes(article.id)
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>
                      </div>

                      <div className="p-5">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-400">
                          <time
                            dateTime={article.dateISO}
                            className="flex items-center gap-1.5"
                          >
                            <CalendarDays size={13} />
                            {article.date}
                          </time>

                          <span className="flex items-center gap-1.5">
                            <Clock3 size={13} />
                            {article.read}
                          </span>
                        </div>

                        <h3
                          onClick={() => openArticle(article)}
                          className="mt-5 cursor-pointer text-xl font-semibold leading-snug text-[#14283d] transition group-hover:text-[#3197ce]"
                        >
                          {article.title}
                        </h3>

                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                          {article.excerpt}
                        </p>

                        <button
                          onClick={() => openArticle(article)}
                          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#3197ce] transition hover:gap-3"
                        >
                          Read article <ArrowUpRight size={17} />
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>

              {visibleArticles.length === 0 && (
                <div className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
                  <Search size={35} className="mx-auto text-[#3197ce]" />

                  <h3 className="mt-5 text-2xl font-semibold">
                    No insights found
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Try another keyword or choose a different category.
                  </p>

                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("All Insights");
                    }}
                    className="mt-4 rounded-full bg-[#3197ce] px-6 py-3 text-sm font-medium text-white"
                  >
                    Clear filters
                  </button>
                </div>
              )}

              {visibleArticles.length > 0 &&
                visibleArticles.length < nonFeatured.length && (
                  <div className="mt-4 text-center">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + 3)}
                      className="inline-flex items-center gap-3 rounded-full border border-[#3197ce]/30 bg-white px-7 py-4 text-sm font-semibold text-[#3197ce] shadow-sm transition hover:bg-[#3197ce] hover:text-white"
                    >
                      Load more insights <ArrowRight size={17} />
                    </button>
                  </div>
                )}
            </section>

            {/* TOPICS */}
            <section
              className="relative isolate mx-auto max-w-[1440px] overflow-hidden px-5 py-10 md:px-10 xl:px-16"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(245,249,253,0.91), rgba(245,249,253,0.35)),url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=2000&q=85')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "24px"
              }}
            >
              <SectionHeading
                kicker="FIND YOUR INTEREST"
                title="Explore by"
                accent="topic."
              />

              <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {topics.map((topic) => (
                  <motion.button
                    key={topic.name}
                    whileHover={{ y: -7, scale: 1.015 }}
                    onClick={() => {
                      selectCategory(topic.cat);
                      document
                        .getElementById("latest")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="group relative min-h-[250px] overflow-hidden rounded-[25px] border border-slate-200 bg-white/90 p-5 text-left shadow-sm backdrop-blur-sm transition hover:border-[#3197ce]/40 hover:shadow-xl"
                  >
                    <span className="absolute right-5 top-5 text-sm font-semibold text-slate-200">
                      {topic.n}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3197ce]/10 to-[#ce31a4]/10 text-[#3197ce] transition group-hover:from-[#3197ce] group-hover:to-[#ce31a4] group-hover:text-white">
                      <topic.icon size={29} />
                    </div>

                    <h3 className="mt-5 text-xl font-semibold text-[#14283d]">
                      {topic.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      {topic.desc}
                    </p>

                    <ArrowUpRight className="absolute bottom-7 right-7 text-[#3197ce] transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </motion.button>
                ))}
              </div>
            </section>

            {/* NEWSLETTER */}
            <section
              className="relative isolate mx-auto my-10 max-w-[1440px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#217eaf] via-[#3197ce] to-[#ce31a4] px-6 py-10 text-white shadow-2xl shadow-[#3197ce]/20 md:px-14 lg:mx-10 xl:mx-auto xl:px-20"
              style={{
                backgroundImage:
                  "linear-gradient(110deg, rgba(33,126,175,0.94), rgba(49,151,206,0.92), rgba(206,49,164,0.90)), url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=2000&q=85')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/20" />

              <div className="pointer-events-none absolute -right-5 -top-16 h-72 w-72 rounded-full border border-white/20" />

              <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

              <div className="relative z-10 grid items-center gap-5 lg:grid-cols-[1.2fr_.8fr]">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest">
                    <Mail size={15} />
                    THE OKTACON BRIEF
                  </span>

                  <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.025em] sm:text-5xl md:text-6xl">
                    Good ideas deserve
                    <br />
                    <span className="text-[#ffe0f6]">to be shared.</span>
                  </h2>

                  <p className="mt-5 max-w-xl text-base leading-8 text-white/80">
                    Get fresh technology insights, innovative ideas and digital
                    trends delivered straight to your inbox.
                  </p>

                  <form
                    onSubmit={handleSubscribe}
                    className="mt-4 flex flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row"
                  >
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="min-w-0 flex-1 rounded-xl px-4 py-3 text-sm text-[#14283d] outline-none placeholder:text-slate-400"
                    />

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14283d] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#ce31a4]"
                    >
                      {subscribed ? (
                        <>
                          Subscribed <Check size={17} />
                        </>
                      ) : (
                        <>
                          Subscribe <ArrowUpRight size={17} />
                        </>
                      )}
                    </button>
                  </form>

                  <span className="mt-4 block text-xs font-medium text-white/75">
                    {subscribed
                      ? "Thanks for joining the Oktacon community!"
                      : "No spam. Just useful ideas. Unsubscribe anytime."}
                  </span>
                </div>

                <div className="hidden items-center justify-center lg:flex">
                  <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/30">
                    <div className="absolute inset-5 rounded-full border border-white/30" />

                    <div className="flex h-36 w-36 items-center justify-center rounded-[35px] bg-white text-[#3197ce] shadow-2xl">
                      <Mail size={65} />
                    </div>

                    <span className="absolute -right-3 top-8 text-4xl">
                      ✦
                    </span>

                    <span className="absolute -left-4 bottom-10 text-4xl">
                      ✧
                    </span>

                    <span className="absolute -bottom-3 right-12 text-3xl">
                      ✦
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* FOOTER */}
           


<footer
  className="relative isolate overflow-hidden rounded-t-[32px] border-t border-[#3197ce]/20 bg-[#f5f9fd] px-5 pb-5 pt-9 text-[#14283d] shadow-2xl shadow-[#3197ce]/10 md:px-10 lg:px-16"
  style={{
    backgroundImage: `
      linear-gradient(
        110deg,
        rgba(245, 249, 253, 0.91),
        rgba(239, 247, 253, 0.75),
        rgba(250, 244, 251, 0.75)
      ),
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "scroll",
  }}
>
  {/* Background Glow Effects */}
  <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#3197ce]/20 blur-[110px]" />

  <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#ce31a4]/15 blur-[110px]" />

  {/* Light Background Overlay */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-white/10 to-[#eaf3fc]/50" />

  {/* Decorative Grid */}
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.10]"
    style={{
      backgroundImage:
        "radial-gradient(circle, #3197ce 1px, transparent 1px)",
      backgroundSize: "28px 28px",
    }}
  />

  <div className="relative mx-auto max-w-[1440px]">

    {/* Top Section */}
    <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-12">

      {/* Brand */}
      <div className="col-span-2 lg:col-span-5">
        <Link
          href="/"
          className="inline-block transition duration-300 hover:scale-[1.03]"
        >
          <Logo />
        </Link>

        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
          Transforming ideas into powerful digital experiences.
          Explore technology, innovation and the future of business
          with Oktacon.
        </p>

        <div className="mt-4 flex items-center gap-2">
          <span className="h-1 w-8 rounded-full bg-[#3197ce] shadow-[0_0_10px_#3197ce]" />
          <span className="h-1 w-5 rounded-full bg-[#ce31a4] shadow-[0_0_10px_#ce31a4]" />

          <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500">
            INNOVATE • CREATE • GROW
          </span>
        </div>
      </div>

      {/* Company Links */}
      <div className="col-span-1 border-l border-[#3197ce]/20 pl-5 lg:col-span-2">
        <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#14283d]">
          <span className="h-5 w-1 rounded-full bg-[#3197ce]" />
          Company
        </h3>

        <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
          {[
            ["Home", "/"],
            ["About Us", "/about"],
            ["Services", "/services"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-[#3197ce]"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Explore */}
      <div className="col-span-1 border-l border-[#ce31a4]/20 pl-5 lg:col-span-2">
        <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#14283d]">
          <span className="h-5 w-1 rounded-full bg-[#ce31a4]" />
          Explore
        </h3>

        <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
          {[
            ["Latest Insights", "/"],
            ["Technology", "/"],
            ["Innovation", "/"],
            ["Digital Trends", "/"],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-[#ce31a4]"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="col-span-2 lg:col-span-3">
        <div className="relative overflow-hidden rounded-2xl border border-[#3197ce]/25 bg-white/75 p-4 shadow-[0_8px_30px_rgba(49,151,206,0.10)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#ce31a4]/40 hover:shadow-[0_12px_35px_rgba(206,49,164,0.15)]">

          <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#3197ce]/15 blur-3xl" />

          <div className="relative">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3197ce]">
              ✦ Have an idea?
            </span>

            <h3 className="mt-2 text-lg font-semibold text-[#14283d]">
              Let's create something amazing.
            </h3>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Let's turn your next big idea into a digital reality.
            </p>

            <Link
              href="/contact"
              className="group mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3197ce] to-[#ce31a4] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[#3197ce]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#ce31a4]/30"
            >
              Let's Talk
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

    </div>

    {/* Glowing Divider */}
    <div className="my-7 h-px bg-gradient-to-r from-transparent via-[#3197ce]/60 to-[#ce31a4]/60" />

    {/* Bottom Bar */}
    <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

      <p className="text-[11px] text-slate-500">
        © {new Date().getFullYear()} Oktacon. All rights reserved.
      </p>

      <div className="flex items-center gap-2 text-[11px] text-slate-600">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3197ce] shadow-[0_0_10px_#3197ce]" />
        Built for innovation
      </div>

      <Link
        href="/"
        className="text-[11px] font-semibold text-[#3197ce] transition hover:text-[#ce31a4]"
      >
        Back to Home ↑
      </Link>

    </div>

  </div>
</footer>



          </motion.div>
        )}
      </AnimatePresence>
    </main>

  );
}

function SectionHeading({ kicker, title, accent, description, index }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <span className="text-xs font-semibold tracking-[0.2em] text-[#ce31a4]">
          {kicker}
        </span>

        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#14283d] sm:text-4xl md:text-5xl">
          {title} <span className="text-[#3197ce]">{accent}</span>
        </h2>

        {description && (
          <p className="mt-3 text-sm text-slate-500 md:text-base">
            {description}
          </p>
        )}
      </div>

      {index && (
        <span className="text-xs font-semibold tracking-widest text-slate-400">
          {index}
        </span>
      )}
    </div>
  );
}

function HeroImage({ image, label, className }) {
  return (
    <div
      className={`absolute z-20 overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-2xl shadow-[#14283d]/15 transition duration-500 hover:z-30 hover:scale-105 ${className}`}
    >
    <img
      src={image}
      alt={`${label} technology`}
      width={500}
      height={300}
      loading="lazy"
      decoding="async"
      className="h-24 w-full object-cover sm:h-28"
    />

      <span className="block px-3 py-2 text-center text-[9px] font-semibold tracking-widest text-[#14283d] sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

function SocialNavigation() {
  return (
    <aside className="fixed left-3 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-2xl border border-white/70 bg-white/80 p-2 shadow-xl shadow-[#14283d]/10 backdrop-blur-xl md:flex">
      <span className="mb-1 text-[8px] font-semibold tracking-[0.2em] text-slate-400 [writing-mode:vertical-rl]">
        CONNECT
      </span>

      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          title={social.name}
          aria-label={social.name}
          style={{ backgroundColor: social.color }}
          className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-semibold text-white shadow-sm transition duration-300 hover:scale-110 hover:rotate-3 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#3197ce] focus:ring-offset-2"
        >
          {social.mark}
        </a>
      ))}
    </aside>
  );
}