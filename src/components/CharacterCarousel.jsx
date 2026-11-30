import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import robot160 from "../assets/shop/roboterpuppe-160-cm-freigestellt.png";
import brillenmann from "../assets/shop/character-host-cutout.png";
import cromagnon from "../assets/images/cromagnon-standing.png";
import velociraptor from "../assets/images/velociraptor.png";
import fokus from "../assets/images/fokus.png";
import portraitBounds from "../data/carousel-portrait-bounds.json";

const characters = [
  {
    id: "alu",
    title: "160 cm Roboter",
    image: robot160,
    link: "/shop/160-cm-roboter",
  },
  {
    id: "host",
    title: "Character Host",
    image: brillenmann,
    link: "/shop/morpho?figur=host",
  },
  {
    id: "cromagnon",
    title: "Cromagnon",
    image: cromagnon,
    link: "/shop/naturwissenschaft?figur=cromagnon",
  },
  {
    id: "velociraptor",
    title: "Velociraptor",
    image: velociraptor,
    link: "/shop/naturwissenschaft?figur=velociraptor",
  },
  {
    id: "fokus",
    title: "Fokus",
    image: fokus,
    link: "/shop/morpho?figur=ts-fuchs",
  },
];

function CharacterCarousel() {
  const [rotation, setRotation] = useState(0);
  const [width, setWidth] = useState(1100);
  const stageRef = useRef(null);
  const portraitHeight = Math.min(360, width * 0.4);
  const radius = Math.min(350, width * (width < 900 ? 0.27 : 0.32));

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.005);
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="character-carousel">
      <div ref={stageRef} className="circle-carousel" style={{ "--portrait-height": `${portraitHeight}px` }}>
        {characters.map((character, index) => {
          const angle =
            rotation + (index / characters.length) * Math.PI * 2;

          const x = Math.sin(angle) * radius;
          const y = Math.cos(angle) * Math.min(90, portraitHeight * 0.25);

          const depth = (Math.cos(angle) + 1) / 2;

          const scale = 0.55 + depth * 0.75;
          const opacity = 0.35 + depth * 0.65;
          const bounds = portraitBounds[character.id];

          return (
            <motion.a
              key={character.id}
              href={character.link}
              className="circle-item"
              whileHover={{
                scale: scale * 1.08,
                y: y - 15,
              }}
              style={{
                left: "50%",
                top: "50%",
                x,
                y,
                scale,
                opacity,
                zIndex: Math.round(depth * 100),
              }}
            >
              <div className="circle-portrait" style={{ width: `${portraitHeight * bounds.w / bounds.h}px` }}>
                <img src={character.image} alt={character.title} style={{
                  width: `${100 * bounds.width / bounds.w}%`,
                  height: `${100 * bounds.height / bounds.h}%`,
                  left: `${-100 * bounds.x / bounds.w}%`,
                  top: `${-100 * bounds.y / bounds.h}%`,
                }} />
              </div>
              <h3>{character.title}</h3>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

export default CharacterCarousel;
