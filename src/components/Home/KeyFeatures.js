import React from "react";
import KeyFeaturesCard from "./KeyFeaturesCard";
import "./FeaturesSection.css";
import styles from "./page.css";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";
import Lenis from "@studio-freight/lenis";

const featuresData = [
  //   {
  //     title: "Matthias Leidinger",
  //     description:
  //       "Originally hailing from Austria, Berlin-based photographer Matthias Leindinger is a young creative brimming with talent and ideas.",
  //     src: "rock.jpg",
  //     link: "https://www.ignant.com/2023/03/25/ad2186-matthias-leidingers-photographic-exploration-of-awe-and-wonder/",
  //     color: "#BBACAF",
  //   },
  {
    title: "Bidding Participation Dashboard",
    description:
      "Manage bids in one place and select the best offers quickly and efficiently.",
    src: "tree.jpg",
    link: "https://www.ignant.com/2022/09/30/clement-chapillon-questions-geographical-and-mental-isolation-with-les-rochers-fauves/",
    color: "#977F6D",
    image: "/Group1000002892.png",
  },
  {
    title: "Onboarding Wizard with Auto Document Verification",
    description:
      "Automate vendor onboarding and ensure compliance with instant document verification.",
    src: "water.jpg",
    link: "https://www.ignant.com/2023/10/28/capturing-balis-many-faces-zissou-documents-the-sacred-and-the-mundane-of-a-fragile-island/",
    color: "#C2491D",
    image: "/Group1000002893.png",
  },
  {
    title: "P2P (Procure-to-Pay) Transaction Dashboard",
    description:
      "Track every step of the procurement process, from ordering to payments, with full transparency.",
    src: "house.jpg",
    link: "https://www.ignant.com/2019/03/13/a-photographic-series-depicting-the-uncertain-future-of-denmarks-treasured-coastlines/",
    color: "#B62429",
    image: "/Group1000002895.png",
  },
  {
    title: "Invoicing Dashboard",
    description:
      "Centralize invoice tracking and streamline payments, reducing delays and discrepancies.",
    src: "cactus.jpg",
    link: "/Group1000002894.png",
    image: "/Group1000002894.png",
    color: "#88A28D",
  },
];

const KeyFeatures = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Optional cleanup for Lenis instance when component unmounts
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main style={{ padding: 30 }} ref={container} className={styles.main}>
      {featuresData.map((project, i) => {
        const targetScale = 1 - (featuresData.length - i) * 0.05;
        return (
          <KeyFeaturesCard
            key={`p_${i}`}
            i={i}
            {...project}
            progress={scrollYProgress}
            range={[i * 0.25, 1]}
            targetScale={targetScale}
          />
        );
      })}
    </main>
  );
};

export default KeyFeatures;
