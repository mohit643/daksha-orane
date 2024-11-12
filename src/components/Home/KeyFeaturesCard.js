import React, { useRef } from "react";
import { useTransform, motion, useScroll } from "framer-motion";
import "./KeyFeaturs.css"; // Assuming you have an equivalent SCSS file
// import image1 from "./../assets/key.png";

const KeyFeaturesCard = ({
  i,
  title,
  description,
  image,
  progress,
  range,
  targetScale,
}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={container} className="cardContainer">
      <motion.div
        style={{
          // backgroundImage: `url(${image1})`,
          backgroundColor: "red",
          maxWidth: "90%",
          height: "auto",
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
          backgroundRepeat: "no-repeat",
        }}
        className="card"
      >
        <h2 className="cardTitle">Key Features</h2>
        <div className="body">
          <div className="description">
            <h1 className="title">{title}</h1>
            <p className="descriptionText">{description}</p>
          </div>

          <div className="imageContainer">
            <motion.div className="inner">
              <img src={image} alt="feature" className="featureImage" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default KeyFeaturesCard;
