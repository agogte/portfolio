import React from "react";
import { Section, SectionHead, Reveal } from "./Signal";
import { ArrowUpRight } from "./Icons";

import utilynx from "../assets/portfolio/NPM.png";
import smartapigateway from "../assets/portfolio/smart-api.png";
import rabbitmqSample from "../assets/portfolio/queue.png";
import urlshortener from "../assets/portfolio/url-shortener.png";

import tictactoe from "../assets/portfolio/tictactoe.png";
import newssummarizer from "../assets/portfolio/newssummaizer.png";
import dadjokes from "../assets/portfolio/dadjokes.png";
import password_generator from "../assets/portfolio/password_generator.png";
import snake from "../assets/portfolio/snake.png";
import candycrush from "../assets/portfolio/candycrush.png";
import hangman from "../assets/portfolio/hangman.png";
import whowantstobeamillionair from "../assets/portfolio/whowantstobeamillionarie.png";

const featured = [
  {
    src: urlshortener,
    title: "URL Shortener: Observability Lab",
    blurb:
      "A shortener whose real subject is production observability: Prometheus metrics, Grafana dashboards and alert thresholds worth reasoning about.",
    stack: ["Node", "Prometheus", "Grafana"],
    href: "https://github.com/agogte/urlshortener",
  },
  {
    src: utilynx,
    title: "utilynx",
    blurb:
      "A published npm package of LINQ-inspired collection and utility functions for TypeScript.",
    stack: ["TypeScript", "npm"],
    href: "https://www.npmjs.com/package/@agogte/utilynx",
  },
  {
    src: smartapigateway,
    title: "Smart API Gateway",
    blurb:
      "Gateway internals written from scratch, covering routing, throttling and request shaping.",
    stack: ["Node"],
    href: "https://github.com/agogte/Smart-Api-Gateway",
  },
  {
    src: rabbitmqSample,
    title: "RabbitMQ Sample",
    blurb:
      "Messaging-queue scenarios and consumer patterns, the groundwork behind pipelines that survive 5× spikes.",
    stack: ["Node", "RabbitMQ"],
    href: "https://github.com/agogte/rabbitMq-sample",
  },
];

const more = [
  { src: newssummarizer, title: "News Summarizer", href: "https://agogte.github.io/newssummarizer/" },
  { src: tictactoe, title: "Tic Tac Toe", href: "https://agogte.github.io/tic-tac-toe/" },
  { src: dadjokes, title: "Dad Jokes", href: "https://agogte.github.io/dadjokes/" },
  { src: password_generator, title: "Password Generator", href: "https://agogte.github.io/passgen_JS/" },
  { src: snake, title: "Snake", href: "https://agogte.github.io/snake/" },
  { src: hangman, title: "Hangman", href: "https://agogte.github.io/hangman/" },
  { src: whowantstobeamillionair, title: "Millionaire", href: "https://agogte.github.io/whowantstobeamillionaire/" },
  { src: candycrush, title: "Candy Crush", href: "https://agogte.github.io/candycrushclone/" },
];

const Portfolio = () => (
  <Section name="portfolio" tone="alt">
    <SectionHead eyebrow="Selected work" title="Also worth a look." />

    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {featured.map(({ src, title, blurb, stack, href }, i) => (
        <Reveal as="li" key={title} delay={i * 40}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-link group flex h-full flex-col p-[22px]"
          >
            <span className="flex items-start justify-between">
              <img src={src} alt="" width={44} height={44} className="h-11 w-11 object-contain" />
              <ArrowUpRight size={14} className="nudge text-accent" />
            </span>
            <h3 className="headline mt-4">{title}</h3>
            <p className="caption mb-3.5 mt-1.5 text-ink-2">{blurb}</p>
            <p className="caption mt-auto text-ink-3">{stack.join(" · ")}</p>
          </a>
        </Reveal>
      ))}
    </ul>

    <Reveal className="mt-10">
      <h3 className="tagline text-center">Also built</h3>
      <ul className="mx-auto mt-4 flex max-w-[700px] flex-wrap justify-center gap-2.5">
        {more.map(({ src, title, href }) => (
          <li key={title}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="caption card-link flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2"
            >
              <img src={src} alt="" width={18} height={18} className="h-[18px] w-[18px] shrink-0 object-contain dark:rounded-[4px] dark:bg-white dark:p-px" />
              {title}
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default Portfolio;
