import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import { work } from "./work-data";
import { WorkCard } from "./WorkCard";

export function Work() {
  const visible = work.slice(0, 6);
  return (
    <section id="work" className="px-6 py-28 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">Selected Work</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h2 className="lg:col-span-7 text-5xl md:text-6xl font-medium tracking-tight text-balance leading-[0.95]">
              Recent case studies <br className="hidden md:block" />& shipped products.
            </h2>
            <p className="lg:col-span-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md lg:pb-2 lg:ml-auto">
              A curated selection of product, web, and mobile design projects spanning fintech, real estate, healthcare and more.
            </p>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {visible.map((p) => (
            <motion.div key={p.title} variants={staggerItem}>
              <WorkCard p={p} />
            </motion.div>
          ))}
        </motion.div>

        {work.length > 6 && (
          <div className="mt-20 flex justify-center">
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 h-10 pl-6 pr-5 rounded-full bg-foreground text-background text-sm font-medium tracking-[0.01em] transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
            >
              See all case studies
              <svg className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.01 11H4v2h12.01v3L20 12l-3.99-4z" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
