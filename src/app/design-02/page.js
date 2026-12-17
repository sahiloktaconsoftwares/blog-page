
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search, ArrowUpRight, ArrowRight, Clock3, CalendarDays,
  Bookmark, X, ChevronRight, Check, Sparkles, BrainCircuit,
  Code2, Cloud, Smartphone, Briefcase, Menu,
} from "lucide-react";

const categories = [
  "All Insights",
  "AI & Machine Learning",
  "Web Development",
  "Cloud & DevOps",
  "Mobile Apps",
  "Business & Tech",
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
    featured: true,
    content: "Artificial intelligence is transforming the way businesses operate. From automating repetitive tasks to delivering intelligent customer experiences, AI is becoming an important part of modern digital transformation. Businesses can use machine learning, predictive analytics and intelligent automation to improve productivity, make better decisions and create new opportunities for growth.",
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
    content: "Modern web applications need to be fast, secure and scalable. Frameworks like React and Next.js make it possible to create responsive digital experiences with powerful rendering strategies and reusable components.",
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
    content: "Cloud infrastructure provides businesses with flexibility, scalability and reliability. With cloud-native architecture and automated deployments, teams can build and maintain systems that grow with business needs.",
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
    content: "Mobile applications are central to modern customer experiences. Cross-platform frameworks and thoughtful UI design help businesses reach users across devices while maintaining consistent performance.",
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
    content: "Digital transformation is about improving processes, creating better experiences and using technology to achieve measurable business outcomes.",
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
    content: "Intelligent automation combines software workflows with AI capabilities. Businesses can reduce manual effort, improve consistency and free teams to focus on higher-value work.",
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
    content: "Great user experience makes technology easier to understand and use. A thoughtful design process combines research, usability, accessibility and visual consistency.",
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
    content: "DevOps practices help development and operations teams collaborate more effectively. Automated testing, continuous integration and monitoring make software delivery more reliable.",
  },
];

const categoryIcons = {
  "AI & Machine Learning": BrainCircuit,
  "Web Development": Code2,
  "Cloud & DevOps": Cloud,
  "Mobile Apps": Smartphone,
  "Business & Tech": Briefcase,
};

const socials = [
  { name: "Instagram", url: "https://www.instagram.com/", mark: "◎", color: "#ce31a4" },
  { name: "Facebook", url: "https://www.facebook.com/", mark: "f", color: "#1877F2" },
  { name: "X", url: "https://x.com/", mark: "𝕏", color: "#222222" },
  { name: "LinkedIn", url: "https://www.linkedin.com/", mark: "in", color: "#0A66C2" },
  { name: "WhatsApp", url: "https://wa.me/", mark: "WA", color: "#25D366" },
];

function SocialNavigation() {
  return (
    <aside className="fixed left-1 top-1/2 z-[60] flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-xl border border-[#e4eaf0] bg-white/95 px-1.5 py-2 shadow-xl backdrop-blur-xl sm:left-2 sm:gap-2 sm:rounded-2xl sm:px-2 sm:py-3">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          title={social.name}
          style={{ backgroundColor: social.color }}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-extrabold text-white shadow-sm transition duration-300 hover:scale-110 hover:-translate-y-0.5"
        >
          {social.mark}
        </a>
      ))}
    </aside>
  );
}

function SectionKicker({ children }) {
  return (
    <span className="text-[10px] font-extrabold tracking-[2px] text-[#3197ce]">
      {children}
    </span>
  );
}

function CategoryLabel({ children }) {
  return (
    <span className="inline-flex w-fit rounded bg-[#ce31a4]/[0.07] px-2.5 py-1.5 text-[10px] font-extrabold text-[#ce31a4]">
      {children}
    </span>
  );
}

function Meta({ article }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-[#687782]">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays size={14} /> {article.date}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock3 size={14} /> {article.read}
      </span>
    </div>
  );
}

export default function DesignTwo() {
  const [category, setCategory] = useState("All Insights");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = useState([]);
  const [visible, setVisible] = useState(5);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const categoryMatch =
        category === "All Insights" || article.category === category;

      const searchMatch = `${article.title} ${article.excerpt} ${article.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [category, search]);

  const featured = articles[0];
  const list = filtered.filter((article) => article.id !== featured.id);
  const visibleArticles = list.slice(0, visible);

  const openArticle = (article) => {
    setSelected(article);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSave = (id) => {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All Insights");
    setVisible(5);
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f7f9fb] font-['DM_Sans',sans-serif] text-[#17212b]">
      <SocialNavigation />

      {/* HEADER */}
      <header className="sticky top-0 z-50 flex min-h-[72px] items-center justify-between gap-4 border-b border-[#e4eaf0] bg-white px-4 sm:px-6 lg:px-[5.5%]">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/oktacon-logo.png"
            alt="Oktacon"
            width={190}
            height={65}
            priority
            className="h-auto w-[125px] sm:w-[150px] lg:w-[165px]"
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          <Link className="text-[13px] font-semibold text-[#52616d] transition hover:text-[#3197ce]" href="/">Home</Link>
          <Link className="text-[13px] font-semibold text-[#52616d] transition hover:text-[#3197ce]" href="/about">About</Link>
          <Link className="text-[13px] font-semibold text-[#52616d] transition hover:text-[#3197ce]" href="/services">Services</Link>
          <Link className="text-[13px] font-semibold text-[#3197ce]" href="/blog">Insights</Link>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[#cfe5f1] bg-[#f4faff] px-3 py-2.5 text-[11px] font-bold text-[#3197ce] transition hover:bg-[#eaf5fb]"
          >
            <ArrowRight size={14} /> Previous Design
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#3197ce] px-4 py-2.5 text-[11px] font-bold text-white transition hover:bg-[#247eae]"
          >
            Let's Talk <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/"
            className="hidden rounded-lg border border-[#cfe5f1] bg-[#f4faff] px-2.5 py-2 text-[10px] font-bold text-[#3197ce] min-[390px]:inline-flex"
          >
            Previous Design
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[#e4eaf0] text-[#17212b]"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute left-0 right-0 top-full flex flex-col gap-4 border-b border-[#e4eaf0] bg-white px-6 py-5 shadow-lg md:hidden"
            >
              <Link onClick={() => setMenuOpen(false)} href="/" className="text-sm font-semibold">Home</Link>
              <Link onClick={() => setMenuOpen(false)} href="/about" className="text-sm font-semibold">About</Link>
              <Link onClick={() => setMenuOpen(false)} href="/services" className="text-sm font-semibold">Services</Link>
              <Link onClick={() => setMenuOpen(false)} href="/blog" className="text-sm font-semibold text-[#3197ce]">Insights</Link>
              <Link onClick={() => setMenuOpen(false)} href="/contact" className="text-sm font-bold text-[#ce31a4]">Let's Talk <ArrowUpRight className="inline" size={15} /></Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <div className="mx-auto w-[92%] max-w-[1160px]">
        {selected ? (
          /* ARTICLE DETAIL */
          <motion.article
            className="py-8 pb-16 sm:py-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={() => setSelected(null)}
              className="mb-7 inline-flex items-center gap-2 text-xs font-extrabold text-[#3197ce] transition hover:text-[#ce31a4]"
            >
              <ArrowRight className="rotate-180" size={17} /> Back to insights
            </button>

            <CategoryLabel>{selected.category}</CategoryLabel>

            <h1 className="mt-4 max-w-[900px] font-['Manrope',sans-serif] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[52px]">
              {selected.title}
            </h1>

            <p className="mt-4 max-w-[800px] text-sm leading-7 text-[#687782] sm:text-base">
              {selected.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#687782]">
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} /> {selected.date}</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 size={15} /> {selected.read}</span>
              <span>{selected.author}</span>
            </div>

            <img
              className="mt-7 h-[250px] w-full rounded-xl object-cover sm:h-[360px] lg:h-[460px]"
              src={selected.image}
              alt={selected.title}
            />

            <div className="mx-auto mt-8 max-w-[780px] space-y-5 text-[14px] leading-8 text-[#52616d] sm:text-[15px]">
              <p>{selected.content}</p>

              <h2 className="pt-3 font-['Manrope',sans-serif] text-2xl font-extrabold text-[#17212b]">Why does this matter?</h2>
              <p>
                Technology continues to evolve, creating new opportunities
                for businesses to improve operations and customer experiences.
                Understanding these changes is an important step towards
                building future-ready digital products.
              </p>

              <h2 className="pt-3 font-['Manrope',sans-serif] text-2xl font-extrabold text-[#17212b]">Building for the future</h2>
              <p>
                The right technology strategy combines innovation, usability,
                performance and scalability. At Oktacon, we believe in
                creating solutions that solve real business challenges.
              </p>

              <Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-extrabold text-[#3197ce] transition hover:text-[#ce31a4]">
                Talk to our team <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.article>
        ) : (
          <>
            {/* HERO INTRO WITH IMAGE COLLAGE */}
            <section className="relative isolate min-h-[390px] overflow-hidden border-b border-[#e4eaf0] py-12 sm:py-16 lg:py-20">
              <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,#fbfdff_0%,rgba(251,253,255,.96)_28%,rgba(251,253,255,.65)_55%,rgba(251,253,255,.3)_100%),linear-gradient(0deg,rgba(251,253,255,.65),transparent_45%)] max-[650px]:bg-[linear-gradient(180deg,rgba(251,253,255,.98)_0%,rgba(251,253,255,.91)_42%,rgba(251,253,255,.42)_100%)]" />

                <div className="absolute right-[10%] top-[10%] h-[155px] w-[230px] rotate-[5deg] overflow-hidden rounded-[18px] border-4 border-white/85 opacity-70 shadow-[0_18px_50px_rgba(25,60,90,.13)] max-lg:right-[5%] max-lg:h-[130px] max-lg:w-[185px] max-[650px]:bottom-10 max-[650px]:right-[5%] max-[650px]:top-auto max-[650px]:h-[105px] max-[650px]:w-[155px]">
                  <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900" alt="" className="h-full w-full object-cover" />
                  <span className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-1 text-[8px] font-extrabold tracking-wider text-[#14283d]">AI INNOVATION</span>
                </div>

                <div className="absolute right-[32%] top-[45%] h-[135px] w-[190px] -rotate-[7deg] overflow-hidden rounded-[18px] border-4 border-white/85 opacity-70 shadow-[0_18px_50px_rgba(25,60,90,.13)] max-lg:right-[28%] max-lg:h-[110px] max-lg:w-[155px] max-[650px]:bottom-[95px] max-[650px]:right-[43%] max-[650px]:top-auto max-[650px]:h-[95px] max-[650px]:w-[135px]">
                  <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900" alt="" className="h-full w-full object-cover" />
                  <span className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-1 text-[8px] font-extrabold tracking-wider text-[#14283d]">WEB DEVELOPMENT</span>
                </div>

                <div className="absolute bottom-[4%] right-[3%] h-[125px] w-[190px] rotate-[4deg] overflow-hidden rounded-[18px] border-4 border-white/85 opacity-70 shadow-[0_18px_50px_rgba(25,60,90,.13)] max-lg:right-[1%] max-lg:h-[105px] max-lg:w-[155px] max-[650px]:bottom-[5px] max-[650px]:right-[25%] max-[650px]:top-auto max-[650px]:h-[90px] max-[650px]:w-[125px]">
                  <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900" alt="" className="h-full w-full object-cover" />
                  <span className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-1 text-[8px] font-extrabold tracking-wider text-[#14283d]">CLOUD TECHNOLOGY</span>
                </div>
              </div>

              <div className="relative z-20 max-w-[620px] max-[650px]:pb-[190px]">
                <div className="flex items-center gap-3 text-[10px] font-extrabold tracking-[2px] text-[#3197ce]">
                  <span className="h-2 w-2 rounded-full bg-[#ce31a4] shadow-[0_0_0_5px_#ce31a41c]" />
                  THE OKTACON KNOWLEDGE HUB
                </div>

                <h1 className="mt-5 font-['Manrope',sans-serif] text-[38px] font-extrabold leading-[1.08] tracking-[-1.8px] sm:text-5xl lg:text-[64px] lg:tracking-[-2.7px]">
                  Technology moves fast.
                  <br />
                  <span className="bg-gradient-to-r from-[#3197ce] to-[#ce31a4] bg-clip-text text-transparent">Stay ahead.</span>
                </h1>

                <p className="mt-4 max-w-[590px] text-sm leading-7 text-[#687782] sm:text-[15px]">
                  Explore ideas, insights and perspectives from the world
                  of technology, innovation and digital transformation.
                </p>
              </div>
            </section>

            {/* SEARCH AND FILTER */}
            <section className="pb-5 pt-9">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <SectionKicker>DISCOVER OUR THINKING</SectionKicker>
                  <h2 className="mt-2 font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight sm:text-[27px]">Explore insights</h2>
                </div>
                <span className="text-[9px] font-extrabold tracking-wider text-[#687782] sm:text-[10px]">{filtered.length} ARTICLES</span>
              </div>

              <div className="mt-5 flex flex-col gap-4 border-b border-[#e4eaf0] pb-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((item) => (
                    <button
                      key={item}
                      onClick={() => {
                        setCategory(item);
                        setVisible(5);
                      }}
                      className={`rounded-md border px-3 py-2 text-[10px] font-bold transition sm:text-[11px] ${
                        category === item
                          ? "border-[#3197ce] bg-[#3197ce] text-white"
                          : "border-transparent bg-transparent text-[#687782] hover:bg-[#eaf5fb] hover:text-[#3197ce]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <label className="flex h-10 w-full min-w-0 items-center gap-2 rounded-md border border-[#e4eaf0] bg-white px-3 text-[#687782] lg:w-[240px] lg:shrink-0">
                  <Search size={17} />
                  <input
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setVisible(5);
                    }}
                    placeholder="Search articles..."
                    className="w-full min-w-0 bg-transparent text-xs text-[#17212b] outline-none placeholder:text-[#98a4ac]"
                  />
                  {search && (
                    <button onClick={() => setSearch("")} aria-label="Clear search" className="shrink-0">
                      <X size={16} />
                    </button>
                  )}
                </label>
              </div>
            </section>

            {/* FEATURED ARTICLE */}
            {category === "All Insights" && !search && (
              <section className="my-5 mb-12 grid overflow-hidden rounded-xl border border-[#e4eaf0] bg-white shadow-[0_8px_30px_rgba(32,57,74,.03)] md:grid-cols-[1.1fr_.9fr]">
                <div
                  onClick={() => openArticle(featured)}
                  className="group relative min-h-[250px] cursor-pointer overflow-hidden bg-[#e8f1f6] sm:min-h-[320px] md:min-h-[340px]"
                >
                  <img src={featured.image} alt={featured.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[9px] font-extrabold tracking-wider text-[#3197ce]">
                    <Sparkles size={14} /> FEATURED STORY
                  </span>
                </div>

                <div className="flex flex-col items-start justify-center p-6 sm:p-8 lg:p-9">
                  <CategoryLabel>{featured.category}</CategoryLabel>
                  <span className="mt-5 text-[9px] font-extrabold tracking-[1.6px] text-[#687782]">EDITOR'S PICK</span>
                  <h2 onClick={() => openArticle(featured)} className="mt-3 cursor-pointer font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight transition hover:text-[#3197ce] sm:text-[27px]">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-[13px] leading-7 text-[#687782]">{featured.excerpt}</p>
                  <div className="mt-4"><Meta article={featured} /></div>
                  <button onClick={() => openArticle(featured)} className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold text-[#3197ce] transition hover:text-[#ce31a4]">
                    Read featured story <ArrowUpRight size={17} />
                  </button>
                </div>
              </section>
            )}

            {/* ARTICLE LIST */}
            <section className="pb-12 pt-4">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <SectionKicker>FRESH PERSPECTIVES</SectionKicker>
                  <h2 className="mt-2 font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight sm:text-[27px]">
                    {category === "All Insights" ? "Recent articles" : category}
                  </h2>
                </div>
                <span className="text-[10px] font-extrabold tracking-wider text-[#687782]">{list.length.toString().padStart(2, "0")} RESULTS</span>
              </div>

              <div className="border-t border-[#e4eaf0]">
                <AnimatePresence mode="popLayout">
                  {visibleArticles.map((article, index) => (
                    <motion.article
                      key={article.id}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3 }}
                      className="relative grid grid-cols-[95px_minmax(0,1fr)] items-center gap-3 border-b border-[#e4eaf0] py-5 sm:grid-cols-[150px_minmax(0,1fr)_38px] sm:gap-5 lg:grid-cols-[220px_minmax(0,1fr)_38px] lg:gap-6"
                    >
                      <div onClick={() => openArticle(article)} className="group relative h-[105px] cursor-pointer overflow-hidden rounded-lg bg-[#eaf0f4] sm:h-[125px] lg:h-[145px]">
                        <img src={article.image} alt={article.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                        <span className="absolute bottom-2 left-2 rounded bg-white px-2 py-1.5 text-[10px] font-extrabold text-[#3197ce]">{String(index + 1).padStart(2, "0")}</span>
                      </div>

                      <div className="min-w-0 pr-8 sm:pr-0">
                        <div className="mb-2 flex flex-wrap items-center gap-2 sm:gap-3">
                          <CategoryLabel>{article.category}</CategoryLabel>
                          <span className="text-[9px] text-[#8a969e]">{article.date}</span>
                        </div>

                        <h3 onClick={() => openArticle(article)} className="cursor-pointer font-['Manrope',sans-serif] text-[13px] font-extrabold leading-snug transition hover:text-[#3197ce] sm:text-base lg:text-[19px]">
                          {article.title}
                        </h3>

                        <p className="mt-2 hidden text-[12px] leading-6 text-[#687782] sm:block lg:text-[13px]">{article.excerpt}</p>

                        <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-[#687782] sm:mt-3 sm:text-[11px]">
                          <span className="inline-flex items-center gap-1.5"><Clock3 size={13} /> {article.read}</span>
                          <button onClick={() => openArticle(article)} className="inline-flex items-center gap-1 font-extrabold text-[#3197ce] transition hover:text-[#ce31a4]">
                            Read article <ArrowUpRight size={15} />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleSave(article.id)}
                        aria-label="Save article"
                        className={`absolute right-0 top-5 grid h-8 w-8 place-items-center rounded-full border transition sm:static sm:h-9 sm:w-9 ${
                          saved.includes(article.id)
                            ? "border-[#ce31a4]/30 bg-[#ce31a4]/10 text-[#ce31a4]"
                            : "border-[#e4eaf0] bg-white text-[#89949c] hover:border-[#ce31a4]/40 hover:text-[#ce31a4]"
                        }`}
                      >
                        <Bookmark size={17} fill={saved.includes(article.id) ? "currentColor" : "none"} />
                      </button>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>

              {visibleArticles.length === 0 && (
                <div className="py-14 text-center text-[#687782]">
                  <Search size={30} className="mx-auto" />
                  <h3 className="mt-3 font-['Manrope',sans-serif] text-lg font-extrabold text-[#17212b]">No articles found</h3>
                  <p className="mt-1 text-sm">Try a different keyword or category.</p>
                  <button onClick={resetFilters} className="mt-4 rounded-md bg-[#3197ce] px-4 py-2.5 text-xs font-bold text-white">Clear filters</button>
                </div>
              )}

              {visibleArticles.length < list.length && visibleArticles.length > 0 && (
                <button onClick={() => setVisible((v) => v + 3)} className="mx-auto mt-6 flex items-center justify-center gap-2 rounded-md border border-[#cfe5f1] bg-white px-6 py-3 text-xs font-extrabold text-[#3197ce] transition hover:bg-[#3197ce] hover:text-white">
                  Load more articles <ChevronRight size={17} />
                </button>
              )}
            </section>

            {/* TOPICS */}
            <section className="pb-14 pt-2">
              <div className="mb-5">
                <SectionKicker>BROWSE BY INTEREST</SectionKicker>
                <h2 className="mt-2 font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight sm:text-[27px]">Explore by topic</h2>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                {categories.slice(1).map((item, index) => {
                  const Icon = categoryIcons[item];
                  return (
                    <button
                      key={item}
                      onClick={() => {
                        setCategory(item);
                        setVisible(5);
                        window.scrollTo({ top: 400, behavior: "smooth" });
                      }}
                      className="group relative min-h-[140px] rounded-lg border border-[#e4eaf0] bg-white p-4 text-left text-[#3197ce] transition duration-300 hover:-translate-y-1 hover:border-[#a9d5eb] hover:shadow-[0_12px_25px_rgba(49,151,206,.08)] sm:min-h-[155px] sm:p-5"
                    >
                      <span className="absolute right-3 top-3 text-[11px] font-extrabold text-[#cbd9e1]">0{index + 1}</span>
                      <Icon size={25} />
                      <h3 className="mt-4 pr-2 font-['Manrope',sans-serif] text-xs font-bold leading-snug text-[#17212b] sm:text-[13px]">{item}</h3>
                      <ArrowUpRight size={18} className="absolute bottom-4 right-3 text-[#ce31a4] transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </button>
                  );
                })}
              </div>
            </section>

            {/* NEWSLETTER */}
            <section className="mb-14 grid gap-7 rounded-xl border border-[#e4eaf0] bg-gradient-to-br from-[#eaf6fc] to-[#fff1fa] px-5 py-8 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-9 lg:px-10">
              <div>
                <SectionKicker>THE OKTACON BRIEF</SectionKicker>
                <h2 className="mt-3 font-['Manrope',sans-serif] text-[29px] font-extrabold leading-tight tracking-tight sm:text-[35px]">
                  Stay curious.
                  <br />
                  <span className="text-[#ce31a4]">Stay informed.</span>
                </h2>
                <p className="mt-3 max-w-[390px] text-[13px] leading-7 text-[#687782]">
                  Get useful technology insights and fresh ideas delivered straight to your inbox.
                </p>
              </div>

              <form onSubmit={subscribe}>
                <label htmlFor="ed-email" className="mb-2 block text-[11px] font-extrabold">Your email address</label>
                <div className="flex flex-col gap-2 rounded-lg border border-[#e4eaf0] bg-white p-1.5 min-[430px]:flex-row">
                  <input
                    id="ed-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-xs outline-none"
                  />
                  <button type="submit" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-[#3197ce] px-4 text-[11px] font-extrabold text-white transition hover:bg-[#247eae]">
                    {subscribed ? <><Check size={16} /> Subscribed</> : <>Subscribe <ArrowUpRight size={16} /></>}
                  </button>
                </div>
                <span className="mt-2 block text-[10px] text-[#687782]">
                  {subscribed ? "Thanks for joining the Oktacon community!" : "No spam. Just useful ideas."}
                </span>
              </form>
            </section>
          </>
        )}
      </div>

      {/* FOOTER */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e4eaf0] bg-white px-5 py-7 sm:px-8 lg:px-[5.5%]">
        <Link href="/" className="flex shrink-0 items-center">
          <Image src="/oktacon-logo.png" alt="Oktacon" width={170} height={58} className="h-auto w-[140px]" />
        </Link>

        <p className="w-full text-[11px] text-[#687782] sm:w-auto">
          Building the future through technology and innovation.
        </p>

        <div className="flex flex-wrap gap-4 text-[10px] text-[#687782]">
          <Link href="/" className="transition hover:text-[#3197ce]">Design 01</Link>
          <Link href="/design-02" className="transition hover:text-[#3197ce]">Design 02</Link>
          <Link href="/contact" className="transition hover:text-[#3197ce]">Contact</Link>
        </div>

        <small className="w-full text-[10px] text-[#687782] sm:w-auto">© 2026 Oktacon. All rights reserved.</small>
      </footer>
    </main>
  );
}
