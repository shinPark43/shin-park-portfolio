"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ChatWindow from "./ChatWindow";

const tags = ["KG", "RAG", "AI"];

export default function HeroSection() {
  return (
    <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col-reverse items-center gap-12 px-6 pt-28 pb-20 lg:flex-row lg:items-center lg:gap-16 lg:pt-32">
      {/* Left column */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left"
      >
        <span className="mb-6 inline-block rounded-md bg-foreground/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted">
          AI Researcher &amp; Developer
        </span>

        <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          Building
          <br />
          Intelligent
          <br />
          <span className="text-accent">Retrieval</span>
          <br />
          Systems
        </h1>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
          Pioneering advancements in Knowledge Graphs and GraphRAG to bridge the
          gap between structured intelligence and large language models.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/research"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-7 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            View Research
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M12 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link
            href="#chat"
            className="inline-flex h-12 items-center rounded-full border border-foreground/20 px-7 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
          >
            Try AI Agent
          </Link>
        </div>

        {/* Research tags */}
        <div className="mt-10 flex items-center gap-4">
          <div className="flex gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-foreground/8 px-2.5 py-1 text-xs font-semibold text-foreground/70"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-sm text-muted">
            Currently researching{" "}
            <strong className="text-foreground">Neural Symbolics</strong> &amp;{" "}
            <br className="hidden sm:block" />
            <strong className="text-foreground">Graph-Enhanced Reasoning</strong>
          </p>
        </div>
      </motion.div>

      {/* Right column — Chat mock */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        className="flex flex-1 items-center justify-center"
      >
        <ChatWindow />
      </motion.div>
    </section>
  );
}
