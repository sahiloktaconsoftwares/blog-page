
"use client";

import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import Logo from "@/components/Logo";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Search, Clock3, CalendarDays,
  Sparkles, ChevronRight, X, Menu, Bookmark, TrendingUp,
  Zap, Code2, BrainCircuit, Cloud, Smartphone, Mail, Check
} from "lucide-react";

const categories = [
  "All Insights",
  "AI & Machine Learning",
  "Web Development",
  "Mobile Apps",
  "Cloud & DevOps",
  "Business & Tech"
];

const articles = [
  {
    id: 1,
    category: "AI & Machine Learning",
    title: "How Artificial Intelligence Is Reshaping the Future of Business",
    excerpt: "Discover how intelligent automation, predictive analytics and AI-powered systems are transforming modern business operations.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200",
    date: "December 12, 2026",
    read: "8 min read",
    author: "Oktacon Team",
    color: "blue",
    content: "Artificial intelligence is transforming the way businesses operate. From automating repetitive tasks to delivering intelligent customer experiences, AI is becoming an important part of modern digital transformation. Businesses can use machine learning, predictive analytics and intelligent automation to improve productivity, make better decisions and create new opportunities for growth."
  },
  {
    id: 2,
    category: "Web Development",
    title: "Building Scalable Web Applications with Modern Technologies",
    excerpt: "Explore the technologies and architecture behind high-performance digital products.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
    date: "December 10, 2026",
    read: "6 min read",
    author: "Development Team",
    color: "pink",
    content: "Modern web applications need to be fast, secure and scalable. Frameworks like React and Next.js make it possible to create responsive digital experiences with powerful rendering strategies and reusable components."
  },
  {
    id: 3,
    category: "Cloud & DevOps",
    title: "Cloud Computing: The Foundation of Modern Digital Growth",
    excerpt: "Understand how cloud infrastructure helps businesses scale securely and efficiently.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000",
    date: "December 08, 2026",
    read: "7 min read",
    author: "Cloud Engineering Team",
    color: "purple",
    content: "Cloud infrastructure provides businesses with flexibility, scalability and reliability. With cloud-native architecture and automated deployments, teams can build and maintain systems that grow with business needs."
  },
  {
    id: 4,
    category: "Mobile Apps",
    title: "The Future of Mobile App Development in a Digital World",
    excerpt: "Explore how mobile-first experiences are changing the way people connect with businesses.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?w=1000",
    date: "December 05, 2026",
    read: "5 min read",
    author: "Mobile Team",
    color: "blue",
    content: "Mobile applications are central to modern customer experiences. Cross-platform frameworks and thoughtful UI design help businesses reach users across devices while maintaining consistent performance."
  },
  {
    id: 5,
    category: "Business & Tech",
    title: "Digital Transformation: Turning Ideas Into Business Impact",
    excerpt: "A practical look at how technology can streamline operations and unlock growth.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000",
    date: "December 02, 2026",
    read: "9 min read",
    author: "Oktacon Insights",
    color: "pink",
    content: "Digital transformation is not simply about adopting new software. It is about improving processes, creating better experiences and using technology to achieve measurable business outcomes."
  },
  {
    id: 6,
    category: "AI & Machine Learning",
    title: "AI Automation: Work Smarter, Not Harder",
    excerpt: "Learn how businesses can use AI to automate workflows and improve productivity.",
    image: "https://images.unsplash.com/photo-1676299081847-824916de030a?w=1000",
    date: "November 28, 2026",
    read: "6 min read",
    author: "AI Innovation Team",
    color: "purple",
    content: "Intelligent automation combines software workflows with AI capabilities. Businesses can reduce manual effort, improve consistency and free teams to focus on higher-value work."
  },
  {
    id: 7,
    category: "Web Development",
    title: "Why User Experience Matters in Modern Software",
    excerpt: "Discover how thoughtful UI/UX design creates better digital products.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1000",
    date: "November 24, 2026",
    read: "5 min read",
    author: "Design Team",
    color: "blue",
    content: "Great user experience makes technology easier to understand and use. A thoughtful design process combines research, usability, accessibility and visual consistency."
  },
  {
    id: 8,
    category: "Cloud & DevOps",
    title: "DevOps Practices That Help Teams Deliver Faster",
    excerpt: "Explore CI/CD, automation and infrastructure practices for modern teams.",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=1000",
    date: "November 20, 2026",
    read: "7 min read",
    author: "DevOps Team",
    color: "pink",
    content: "DevOps practices help development and operations teams collaborate more effectively. Automated testing, continuous integration and monitoring make software delivery more reliable."
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 }
};

const topics = [
  { name: "Artificial Intelligence", desc: "Smarter systems. Better decisions.", icon: BrainCircuit, cat: "AI & Machine Learning", n: "01" },
  { name: "Web Development", desc: "Engineering tomorrow's web.", icon: Code2, cat: "Web Development", n: "02" },
  { name: "Cloud & DevOps", desc: "Build. Deploy. Scale.", icon: Cloud, cat: "Cloud & DevOps", n: "03" },
  { name: "Mobile Innovation", desc: "Experiences beyond the screen.", icon: Smartphone, cat: "Mobile Apps", n: "04" }
];

const socials = [
  { name: "Instagram", url: "https://www.instagram.com/", mark: "◎", color: "#ce31a4" },
  { name: "Facebook", url: "https://www.facebook.com/", mark: "f", color: "#1877F2" },
  { name: "X", url: "https://x.com/", mark: "𝕏", color: "#222222" },
  { name: "LinkedIn", url: "https://www.linkedin.com/", mark: "in", color: "#0A66C2" },
  { name: "WhatsApp", url: "https://wa.me/", mark: "WA", color: "#25D366" }
];

const fontStyles = [
  { family: "Arial, sans-serif", weight: 900, color: "#3197ce", italic: false },
  { family: "Georgia, serif", weight: 700, color: "#ce31a4", italic: true },
  { family: "'Trebuchet MS', sans-serif", weight: 800, color: "#557bd0", italic: false },
  { family: "Georgia, serif", weight: 400, color: "#14283d", italic: true },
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

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const categoryMatch =
        activeCategory === "All Insights" || article.category === activeCategory;

      const term = search.toLowerCase();
      const searchMatch =
        article.title.toLowerCase().includes(term) ||
        article.excerpt.toLowerCase().includes(term) ||
        article.category.toLowerCase().includes(term);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const featured = articles[0];
  const nonFeatured = filteredArticles.filter((article) => article.id !== featured.id);
  const visibleArticles = nonFeatured.slice(0, visibleCount);

  const toggleSave = (id) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  const openArticle = (article) => {
    setSelectedArticle(article);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectCategory = (category) => {
    setActiveCategory(category);
    setVisibleCount(6);
  };

  const [ideaIndex, setIdeaIndex] = useState(0);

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

        <div className={`${menuOpen ? "flex" : "hidden"} absolute left-4 right-4 top-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          <a href="/" className="text-sm font-semibold text-slate-600 transition hover:text-[#3197ce]">Home</a>
          <a href="/about" className="text-sm font-semibold text-slate-600 transition hover:text-[#3197ce]">About</a>
          <a href="/services" className="text-sm font-semibold text-slate-600 transition hover:text-[#3197ce]">Services</a>
          <a href="/blog" className="text-sm font-bold text-[#3197ce]">Insights</a>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="/contact" className="hidden items-center gap-2 rounded-full bg-[#14283d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#3197ce] sm:inline-flex">
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <Link href="/design-02" className="inline-flex items-center gap-2 rounded-full bg-[#3197ce] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-[#3197ce]/20 transition hover:-translate-y-1 hover:bg-[#267eae] sm:px-5 sm:text-sm">
            Next Design <span>→</span>
          </Link>

          <button
            className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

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
              className="mb-10 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-[#3197ce] hover:text-[#3197ce]"
            >
              <ArrowRight className="rotate-180" size={17} /> Back to insights
            </button>

            <div className="mb-8">
              <span className="inline-flex rounded-full bg-[#3197ce]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#3197ce]">
                {selectedArticle.category}
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#14283d] md:text-6xl">
                {selectedArticle.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-500">
                {selectedArticle.excerpt}
              </p>
              <div className="mt-7 flex flex-wrap gap-5 text-sm text-slate-500">
                <span className="flex items-center gap-2"><CalendarDays size={15} />{selectedArticle.date}</span>
                <span className="flex items-center gap-2"><Clock3 size={15} />{selectedArticle.read}</span>
                <span>{selectedArticle.author}</span>
              </div>
            </div>

            <img
              src={selectedArticle.image}
              className="max-h-[520px] w-full rounded-[28px] object-cover shadow-xl"
              alt={selectedArticle.title}
            />

            <div className="mx-auto max-w-3xl py-12 text-lg leading-9 text-slate-600">
              <p>{selectedArticle.content}</p>
              <h2 className="mb-4 mt-12 text-3xl font-extrabold text-[#14283d]">Why does this matter?</h2>
              <p>
                Technology continues to evolve, creating new opportunities
                for businesses to improve operations and customer experiences.
                Understanding these changes is an important step towards
                building future-ready digital products.
              </p>
              <h2 className="mb-4 mt-12 text-3xl font-extrabold text-[#14283d]">Building for the future</h2>
              <p>
                The right technology strategy combines innovation, usability,
                performance and scalability. At Oktacon, we believe in
                creating solutions that solve real business challenges.
              </p>

              <div className="mt-12 rounded-3xl bg-gradient-to-br from-[#3197ce] to-[#ce31a4] p-8 text-white shadow-xl md:p-10">
                <Sparkles size={28} />
                <h3 className="mt-5 text-2xl font-extrabold">Have an idea? Let's build something innovative.</h3>
                <a href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#14283d] transition hover:-translate-y-1">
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
            <section className="relative mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-10 overflow-hidden px-5 py-16 md:px-10 lg:grid-cols-[1.05fr_.95fr] lg:py-20 xl:px-16">
              <div className="pointer-events-none absolute right-0 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#3197ce]/10 blur-[100px]" />
              <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-[300px] w-[300px] rounded-full bg-[#ce31a4]/10 blur-[100px]" />

              <div className="relative z-10">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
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
                    className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#3197ce]/20 bg-white/80 px-4 py-2 text-xs font-extrabold tracking-[0.18em] text-[#3197ce] shadow-sm"
                  >
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#ce31a4]" />
                    THE OKTACON BLOG HUB
                  </motion.div>
                 
                  <motion.h1
                    variants={fadeUp}
                    className="max-w-3xl text-5xl font-black leading-[1.06] tracking-[-0.055em] text-[#14283d] sm:text-6xl lg:text-7xl xl:text-[82px]"
                  >
                    Ideas that shape

                    <span className="block">
                      what's{" "}
                      <span className="relative inline-grid align-baseline">
                        {/* Keeps the heading width stable */}
                        <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                          next.
                        </span>

                        <AnimatePresence mode="wait">
                          <motion.span
                            key={ideaIndex}
                            initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
                            transition={{
                              duration: 0.65,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              fontFamily: fontStyles[ideaIndex].family,
                              fontWeight: fontStyles[ideaIndex].weight,
                              color: fontStyles[ideaIndex].color,
                              fontStyle: fontStyles[ideaIndex].italic ? "italic" : "normal",
                            }}
                            className="col-start-1 row-start-1 inline-block"
                          >
                            next.
                          </motion.span>
                        </AnimatePresence>
                      </span>
                    </span>
                  </motion.h1>

                  <motion.p variants={fadeUp} className="mt-7 max-w-xl text-base leading-8 text-slate-500 md:text-lg">
                    Explore fresh perspectives, technology trends and
                    practical insights that help businesses innovate,
                    build and grow in a digital-first world.
                  </motion.p>

                  <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-5">
                    <a href="#latest" className="group inline-flex items-center gap-3 rounded-full bg-[#3197ce] px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-[#3197ce]/25 transition hover:-translate-y-1 hover:bg-[#267eae]">
                      Explore insights <ChevronRight size={18} className="transition group-hover:translate-x-1" />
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
                    {/* RESPONSIVE OUTER RING */}
                    <motion.div
                      className="absolute left-1/2 top-1/2 aspect-square w-[75%] max-w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#3197ce]/40"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                    />

                    {/* RESPONSIVE INNER RING */}
                    <motion.div
                      className="absolute left-1/2 top-1/2 aspect-square w-[57%] max-w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ce31a4]/30"
                      animate={{ rotate: -360, scale: [1, 1.04, 1] }}
                      transition={{
                        rotate: { duration: 35, repeat: Infinity, ease: "linear" },
                        scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                      }}
                    />

                    {/* CENTER AI ICON */}
                    <motion.div
                      className="absolute left-1/2 top-1/2 z-20 flex aspect-square w-[25%] max-w-44 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[25px] bg-gradient-to-br from-[#3197ce] to-[#ce31a4] text-white shadow-2xl shadow-[#3197ce]/40 sm:rounded-[35px]"
                      animate={{
                        y: [0, -10, 0],
                        rotate: [0, 3, -3, 0],
                        boxShadow: [
                          "0 15px 40px rgba(49,151,206,0.25)",
                          "0 25px 65px rgba(206,49,164,0.35)",
                          "0 15px 40px rgba(49,151,206,0.25)"
                        ]
                      }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      whileHover={{ scale: 1.08 }}
                    >
                      <BrainCircuit className="h-[55%] w-[55%]" strokeWidth={1.1} />

                      <motion.div
                        className="absolute -inset-3 -z-10 rounded-[35px] bg-gradient-to-r from-[#3197ce]/40 to-[#ce31a4]/40 blur-xl"
                        animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.9, 1.15, 0.9] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                    </motion.div>

                    {/* IMAGE CARD 1 */}
                    <motion.div
                      className="absolute left-[1%] top-[12%] z-30 w-[34%] max-w-48 sm:left-[2%] sm:top-[10%]"
                      animate={{ y: [0, -14, 0], rotate: [-6, -3, -6] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      whileHover={{ scale: 1.08, rotate: 0 }}
                    >
                      <HeroImage
                        className="w-full"
                        image="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500"
                        label="AI INNOVATION"
                      />
                    </motion.div>

                    {/* IMAGE CARD 2 */}
                    <motion.div
                      className="absolute right-[1%] top-[15%] z-30 w-[34%] max-w-48 sm:right-[2%] sm:top-[12%]"
                      animate={{ y: [0, 14, 0], rotate: [6, 9, 6] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      whileHover={{ scale: 1.08, rotate: 0 }}
                    >
                      <HeroImage
                        className="w-full"
                        image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500"
                        label="DEVELOPMENT"
                      />
                    </motion.div>
                   
                    {/* IMAGE CARD 3 */}
                    <motion.div
                      className="absolute bottom-[20%] left-1/2 z-30 w-[36%] max-w-52 -translate-x-1/2 sm:bottom-[17%] sm:w-[38%] md:bottom-[15%] lg:bottom-[12%]"
                      animate={{ y: [0, -10, 0], rotate: [2, -2, 2] }}
                      transition={{
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                      }}
                      whileHover={{ scale: 1.08, rotate: 0 }}
                    >
                      <HeroImage
                        className="w-full"
                        image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500"
                        label="CLOUD TECHNOLOGY"
                      />
                    </motion.div>


                    {/* FLOATING BADGES - TABLET AND DESKTOP */}
                    <motion.div
                      className="absolute left-0 top-[49%] z-40 hidden items-center gap-2 rounded-xl border border-[#3197ce]/20 bg-white/95 px-3 py-2 text-xs font-bold text-[#3197ce] shadow-xl md:flex lg:px-4 lg:py-3 lg:text-sm"
                      animate={{ x: [0, -8, 0], y: [0, -6, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Zap size={17} />
                      Innovation
                    </motion.div>

                    <motion.div
                      className="absolute right-0 top-[53%] z-40 hidden items-center gap-2 rounded-xl border border-[#ce31a4]/20 bg-white/95 px-3 py-2 text-xs font-bold text-[#ce31a4] shadow-xl md:flex lg:px-4 lg:py-3 lg:text-sm"
                      animate={{ x: [0, 8, 0], y: [0, 6, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity }}
                    >
                      <Code2 size={17} />
                      Technology
                    </motion.div>

                    {/* ANIMATED ORBIT DOTS */}
                    <motion.div
                      className="absolute left-[18%] top-[27%] h-2 w-2 rounded-full bg-[#3197ce] shadow-lg shadow-[#3197ce]/50 sm:h-3 sm:w-3"
                      animate={{ scale: [1, 1.8, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />

                    <motion.div
                      className="absolute bottom-[25%] right-[18%] h-2.5 w-2.5 rounded-full bg-[#ce31a4] shadow-lg shadow-[#ce31a4]/50 sm:h-4 sm:w-4"
                      animate={{ scale: [1, 1.7, 1], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                    />
                  </motion.div>
                  </section>


            {/* FEATURED STORY */}
            <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 xl:px-16">
              <SectionHeading kicker="HANDPICKED FOR YOU" title="Featured" accent="story." index="01 — 04" />

              <motion.div
                className="mt-8 grid gap-5 lg:grid-cols-[1.65fr_1fr]"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
              >
                <motion.article
                  variants={fadeUp}
                  onClick={() => openArticle(featured)}
                  whileHover={{ y: -7 }}
                  className="group relative min-h-[480px] cursor-pointer overflow-hidden rounded-[28px] bg-[#14283d] shadow-xl"
                >
                  <img src={featured.image} alt={featured.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091827] via-[#091827]/55 to-transparent" />
                  <span className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-extrabold tracking-wider text-white backdrop-blur-md">
                    <Sparkles size={13} /> FEATURED INSIGHT
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                    <span className="rounded-full bg-[#3197ce] px-3 py-2 text-xs font-bold text-white">{featured.category}</span>
                    <h3 className="mt-5 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">{featured.title}</h3>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75">{featured.excerpt}</p>
                    <div className="mt-7 flex items-center justify-between border-t border-white/20 pt-5 text-sm font-semibold text-white">
                      <span className="flex items-center gap-2"><Clock3 size={14} />{featured.read}</span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#3197ce] transition group-hover:bg-[#ce31a4] group-hover:text-white"><ArrowUpRight /></span>
                    </div>
                  </div>
                </motion.article>

                <motion.div variants={fadeUp} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#3197ce] to-[#267eae] p-7 text-white shadow-lg">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20"><TrendingUp size={25} /></div>
                    <span className="mt-7 block text-xs font-extrabold tracking-[0.2em] text-white/70">OUR FOCUS</span>
                    <h3 className="mt-3 text-4xl font-black leading-tight">Think. Build.<br /><span className="text-[#ffe0f6]">Innovate.</span></h3>
                    <p className="mt-4 max-w-xs text-sm leading-6 text-white/80">Ideas and technology for a smarter digital future.</p>
                    <span className="absolute -bottom-16 -right-5 text-[220px] font-black leading-none text-white/[0.08]">O</span>
                  </div>

                  <div
                    onClick={() => openArticle(articles[1])}
                    className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#ce31a4]">02 / DEVELOPMENT</span>
                      <ArrowUpRight className="text-[#3197ce] transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                    <h3 className="mt-10 text-2xl font-extrabold leading-snug text-[#14283d]">Building digital experiences that matter.</h3>
                    <span className="mt-5 text-sm font-bold text-[#3197ce]">Explore story →</span>
                  </div>
                </motion.div>
              </motion.div>
            </section>

           
            {/* LATEST INSIGHTS */}
            <section
              id="latest"
              className="relative mx-auto max-w-[1440px] scroll-mt-8 overflow-hidden px-5 py-20 md:px-10 xl:px-16"
            >
              {/* Background decoration */}
              <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#3197ce]/[0.07] blur-[100px]" />
              <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#ce31a4]/[0.06] blur-[100px]" />

              <div className="relative">
                {/* Section heading */}
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#3197ce]/20 bg-[#3197ce]/[0.06] px-4 py-2 text-[11px] font-extrabold tracking-[0.18em] text-[#3197ce]">
                      <Sparkles size={14} />
                      EXPLORE OUR THINKING
                    </div>

                    <SectionHeading
                      title="Latest"
                      accent="insights."
                      description="Fresh perspectives, emerging technologies and ideas that move businesses forward."
                    />
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3197ce]/10 text-[#3197ce]">
                      <TrendingUp size={19} />
                    </span>
                    <span>
                      <strong className="block text-[#14283d]">Ideas worth exploring</strong>
                      New perspectives for a digital future
                    </span>
                  </div>
                </div>

                {/* Filters and search */}
                <div className="mt-10 rounded-[24px] border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-xl">
                  <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                    {/* Category filters */}
                    <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => selectCategory(category)}
                          aria-pressed={activeCategory === category}
                          className={`shrink-0 rounded-full px-4 py-3 text-xs font-bold transition-all duration-300 sm:text-sm ${
                            activeCategory === category
                              ? "bg-[#3197ce] text-white shadow-lg shadow-[#3197ce]/25"
                              : "border border-slate-200 bg-white text-slate-500 hover:border-[#3197ce]/50 hover:bg-[#3197ce]/5 hover:text-[#3197ce]"
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>

                    {/* Search */}
                    <div className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-slate-50/80 px-5 py-3 transition-all duration-300 focus-within:border-[#3197ce] focus-within:bg-white focus-within:shadow-lg focus-within:shadow-[#3197ce]/10 xl:max-w-[310px]">
                      <Search size={18} className="shrink-0 text-[#3197ce]" />

                      <input
                        value={search}
                        onChange={(e) => {
                          setSearch(e.target.value);
                          setVisibleCount(6);
                        }}
                        placeholder="Search articles..."
                        className="w-full bg-transparent text-sm text-[#14283d] outline-none placeholder:text-slate-400"
                      />

                      {search && (
                        <button
                          onClick={() => setSearch("")}
                          aria-label="Clear search"
                          className="shrink-0 text-slate-400 transition hover:text-[#ce31a4]"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Results information */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div className="text-sm text-slate-500">
                    Showing{" "}
                    <strong className="text-[#14283d]">
                      {visibleArticles.length}
                    </strong>{" "}
                    insights
                    {activeCategory !== "All Insights" && (
                      <span className="ml-2 text-[#3197ce]">
                        / {activeCategory}
                      </span>
                    )}
                  </div>

                  <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#3197ce]">
                    {filteredArticles.length.toString().padStart(2, "0")} ARTICLES FOUND
                  </span>
                </div>

                {/* Editorial article grid */}
                <motion.div
                  layout
                  className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-12"
                >
                  <AnimatePresence mode="popLayout">
                    {visibleArticles.map((article, index) => (
                      <motion.article
                        layout
                        key={article.id}
                        initial={{ opacity: 0, y: 35, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(index * 0.06, 0.3),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{ y: -6 }}
                        className={`group relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-sm transition-all duration-500 hover:border-[#3197ce]/30 hover:shadow-2xl hover:shadow-[#14283d]/10 ${
                          index === 0
                            ? "min-h-[510px] md:col-span-2 xl:col-span-7 xl:row-span-2"
                            : index < 3
                              ? "min-h-[430px] xl:col-span-5"
                              : "min-h-[420px] xl:col-span-4"
                        }`}
                      >
                        {index === 0 ? (
                          /* Large featured editorial card */
                          <div
                            className="absolute inset-0 cursor-pointer"
                            onClick={() => openArticle(article)}
                          >
                            <img
                              src={article.image}
                              alt={article.title}
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#101e30] via-[#14283d]/45 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#14283d]/30 to-transparent" />

                            {/* Featured label */}
                            <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-[10px] font-extrabold tracking-[0.15em] text-white shadow-lg backdrop-blur-xl">
                              <span className="h-2 w-2 animate-pulse rounded-full bg-[#ce31a4]" />
                              EDITOR'S PICK
                            </div>

                            {/* Save button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSave(article.id);
                              }}
                              aria-label="Save article"
                              className={`absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 backdrop-blur-xl transition-all duration-300 hover:scale-110 ${
                                saved.includes(article.id)
                                  ? "bg-[#ce31a4] text-white"
                                  : "bg-white/20 text-white hover:bg-white hover:text-[#ce31a4]"
                              }`}
                            >
                              <Bookmark
                                size={18}
                                fill={
                                  saved.includes(article.id)
                                    ? "currentColor"
                                    : "none"
                                }
                              />
                            </button>

                            {/* Featured content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9 lg:p-10">
                              <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-[11px] font-bold text-white backdrop-blur-xl">
                                {article.category}
                              </span>

                              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-white/70">
                                <span className="flex items-center gap-2">
                                  <CalendarDays size={14} />
                                  {article.date}
                                </span>
                                <span className="flex items-center gap-2">
                                  <Clock3 size={14} />
                                  {article.read}
                                </span>
                              </div>

                              <h3 className="mt-4 max-w-3xl text-2xl font-black leading-tight text-white transition-colors duration-300 group-hover:text-[#d7f2ff] sm:text-3xl lg:text-4xl">
                                {article.title}
                              </h3>

                              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 line-clamp-2 sm:text-base">
                                {article.excerpt}
                              </p>

                              <div className="mt-7 flex items-center justify-between">
                                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-white">
                                  Read featured story
                                  <ArrowUpRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                  />
                                </span>

                                <span className="hidden text-xs font-bold tracking-widest text-white/50 sm:block">
                                  01 / FEATURED
                                </span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          /* Standard editorial cards */
                          <>
                            <div
                              className="relative h-56 cursor-pointer overflow-hidden"
                              onClick={() => openArticle(article)}
                            >
                              <img
                                src={article.image}
                                alt={article.title}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                              />

                              <div className="absolute inset-0 bg-gradient-to-t from-[#14283d]/45 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                              <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-white/90 px-3 py-2 text-[10px] font-extrabold text-[#3197ce] shadow-lg backdrop-blur-xl">
                                {article.category}
                              </span>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSave(article.id);
                                }}
                                aria-label="Save article"
                                className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-lg backdrop-blur-xl transition-all duration-300 hover:scale-110 ${
                                  saved.includes(article.id)
                                    ? "bg-[#ce31a4] text-white"
                                    : "bg-white/90 text-slate-600 hover:text-[#ce31a4]"
                                }`}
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

                            <div className="flex h-[calc(100%-224px)] flex-col p-6">
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-400">
                                <span className="flex items-center gap-1.5">
                                  <CalendarDays size={13} />
                                  {article.date}
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <Clock3 size={13} />
                                  {article.read}
                                </span>
                              </div>

                              <h3
                                onClick={() => openArticle(article)}
                                className="mt-4 cursor-pointer text-lg font-extrabold leading-snug text-[#14283d] transition-colors duration-300 group-hover:text-[#3197ce]"
                              >
                                {article.title}
                              </h3>

                              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                                {article.excerpt}
                              </p>

                              <div className="mt-auto pt-6">
                                <div className="mb-5 h-px w-full bg-slate-100 transition-colors duration-300 group-hover:bg-[#3197ce]/20" />

                                <button
                                  onClick={() => openArticle(article)}
                                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#3197ce] transition-all duration-300 hover:gap-3"
                                >
                                  Read article
                                  <ArrowUpRight size={17} />
                                </button>
                              </div>
                            </div>
                          </>
                        )}
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* Empty state */}
                {visibleArticles.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 rounded-[28px] border border-dashed border-slate-300 bg-white px-5 py-20 text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3197ce]/10 text-[#3197ce]">
                      <Search size={28} />
                    </div>

                    <h3 className="mt-6 text-2xl font-extrabold text-[#14283d]">
                      No insights found
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Try another keyword or choose a different category.
                    </p>

                    <button
                      onClick={() => {
                        setSearch("");
                        selectCategory("All Insights");
                      }}
                      className="mt-7 rounded-full bg-[#3197ce] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#3197ce]/20 transition hover:-translate-y-1 hover:bg-[#217eaf]"
                    >
                      Clear filters
                    </button>
                  </motion.div>
                )}

                {/* Load more */}
                {visibleArticles.length > 0 &&
                  visibleArticles.length < nonFeatured.length && (
                    <div className="mt-12 flex justify-center">
                      <button
                        onClick={() => setVisibleCount((prev) => prev + 3)}
                        className="group inline-flex items-center gap-3 rounded-full border border-[#3197ce]/30 bg-white px-8 py-4 text-sm font-extrabold text-[#3197ce] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#3197ce] hover:bg-[#3197ce] hover:text-white hover:shadow-xl hover:shadow-[#3197ce]/20"
                      >
                        Load more insights
                        <ArrowRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </button>
                    </div>
                  )}
              </div>
            </section>


            {/* TOPICS */}
            <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 xl:px-16">
              <SectionHeading kicker="FIND YOUR INTEREST" title="Explore by" accent="topic." />

              <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {topics.map((topic) => (
                  <motion.button
                    key={topic.name}
                    whileHover={{ y: -7, scale: 1.015 }}
                    onClick={() => {
                      selectCategory(topic.cat);
                      document.getElementById("latest")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="group relative min-h-[250px] overflow-hidden rounded-[25px] border border-slate-200 bg-white p-7 text-left shadow-sm transition hover:border-[#3197ce]/40 hover:shadow-xl"
                  >
                    <span className="absolute right-5 top-5 text-sm font-black text-slate-200">{topic.n}</span>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3197ce]/10 to-[#ce31a4]/10 text-[#3197ce] transition group-hover:from-[#3197ce] group-hover:to-[#ce31a4] group-hover:text-white">
                      <topic.icon size={29} />
                    </div>
                    <h3 className="mt-7 text-xl font-extrabold text-[#14283d]">{topic.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">{topic.desc}</p>
                    <ArrowUpRight className="absolute bottom-7 right-7 text-[#3197ce] transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </motion.button>
                ))}
              </div>
            </section>

            {/* NEWSLETTER */}
            <section className="relative mx-auto my-16 max-w-[1440px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#217eaf] via-[#3197ce] to-[#ce31a4] px-6 py-16 text-white shadow-2xl shadow-[#3197ce]/20 md:px-14 lg:mx-10 xl:mx-auto xl:px-20">
              <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/20" />
              <div className="pointer-events-none absolute -right-5 -top-16 h-72 w-72 rounded-full border border-white/20" />
              <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

              <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-extrabold tracking-widest">
                    <Mail size={15} /> THE OKTACON BRIEF
                  </span>
                  <h2 className="mt-7 text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl">
                    Good ideas deserve<br /><span className="text-[#ffe0f6]">to be shared.</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-8 text-white/80">
                    Get fresh technology insights, innovative ideas and
                    digital trends delivered straight to your inbox.
                  </p>

                  <form onSubmit={handleSubscribe} className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="min-w-0 flex-1 rounded-xl px-4 py-3 text-sm text-[#14283d] outline-none placeholder:text-slate-400"
                    />
                    <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14283d] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#ce31a4]">
                      {subscribed ? <>Subscribed <Check size={17} /></> : <>Subscribe <ArrowUpRight size={17} /></>}
                    </button>
                  </form>
                  <span className="mt-4 block text-xs font-medium text-white/75">
                    {subscribed ? "Thanks for joining the Oktacon community!" : "No spam. Just useful ideas. Unsubscribe anytime."}
                  </span>
                </div>

                <div className="hidden items-center justify-center lg:flex">
                  <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/30">
                    <div className="absolute inset-5 rounded-full border border-white/30" />
                    <div className="flex h-36 w-36 items-center justify-center rounded-[35px] bg-white text-[#3197ce] shadow-2xl">
                      <Mail size={65} />
                    </div>
                    <span className="absolute -right-3 top-8 text-4xl">✦</span>
                    <span className="absolute -left-4 bottom-10 text-4xl">✧</span>
                    <span className="absolute -bottom-3 right-12 text-3xl">✦</span>
                  </div>
                </div>
              </div>
            </section>

            {/* FOOTER */}
            <footer className="border-t border-slate-200 bg-white/70 px-5 py-12 md:px-10">
              <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
                <div>
                  <Link href="/" className="inline-block"><Logo /></Link>
                  <p className="mt-3 text-sm text-slate-500">Building the future through technology and innovation.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-slate-500">
                  <a href="/" className="transition hover:text-[#3197ce]">Home</a>
                  <a href="/about" className="transition hover:text-[#3197ce]">About</a>
                  <a href="/services" className="transition hover:text-[#3197ce]">Services</a>
                  <a href="/contact" className="transition hover:text-[#3197ce]">Contact</a>
                </div>
                <span className="text-xs text-slate-400">© 2026 Oktacon. All rights reserved.</span>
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
        <span className="text-xs font-extrabold tracking-[0.2em] text-[#ce31a4]">{kicker}</span>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-[#14283d] sm:text-4xl md:text-5xl">
          {title} <span className="text-[#3197ce]">{accent}</span>
        </h2>
        {description && <p className="mt-3 text-sm text-slate-500 md:text-base">{description}</p>}
      </div>
      {index && <span className="text-xs font-extrabold tracking-widest text-slate-400">{index}</span>}
    </div>
  );
}

function HeroImage({ image, label, className }) {
  return (
    <div className={`absolute z-20 overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-2xl shadow-[#14283d]/15 transition duration-500 hover:z-30 hover:scale-105 ${className}`}>
      <img src={image} alt={label} className="h-24 w-full object-cover sm:h-28" />
      <span className="block px-3 py-2 text-center text-[9px] font-black tracking-widest text-[#14283d] sm:text-[10px]">{label}</span>
    </div>
  );
}

function SocialNavigation() {
  return (
    <aside className="fixed left-3 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-2xl border border-white/70 bg-white/80 p-2 shadow-xl shadow-[#14283d]/10 backdrop-blur-xl md:flex">
      <span className="mb-1 text-[8px] font-black tracking-[0.2em] text-slate-400 [writing-mode:vertical-rl]">CONNECT</span>
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          title={social.name}
          aria-label={social.name}
          style={{ backgroundColor: social.color }}
          className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black text-white shadow-sm transition duration-300 hover:scale-110 hover:rotate-3 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#3197ce] focus:ring-offset-2"
        >
          {social.mark}
        </a>
      ))}
    </aside>
  );
}
