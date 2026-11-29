import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import chromAnimatronic from "../assets/images/chromanimatronic.png";
import brillenmann from "../assets/images/Brillenmann.png";
import cromagnon from "../assets/images/Cromagnonmensch.png";
import velociraptor from "../assets/images/velociraptor.png";
import fokus from "../assets/images/fokus.png";

const characters = [
  {
    id: 1,
    title: "Chrom Animatronic",
    image: chromAnimatronic,
    link: "/characters/morpho?figur=chrom",
    offsetY: 30,
  },
  {
    id: 2,
    title: "Character Host",
    image: brillenmann,
    link: "/characters/morpho?figur=host",
    offsetY: 80,
  },
  {
    id: 3,
    title: "Cromagnon",
    image: cromagnon,
    link: "/characters/naturwissenschaft?figur=cromagnon",
    offsetY: 70,
  },
  {
    id: 4,
    title: "Velociraptor",
    image: velociraptor,
    link: "/characters/naturwissenschaft?figur=velociraptor",
    offsetY: 90,
  },{
  id: 5,
  title: "Fokus",
  image: fokus,
  link: "/characters/morpho?figur=ts-fuchs",
  offsetY: 70,
},

];

function CharacterCarousel() {
  const [rotation, setRotation] = useState(0);

  const radius = 350;

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.005);
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="character-carousel">
      {/* <h2>Our Characters</h2> */}

      <div className="circle-carousel">
        {characters.map((character, index) => {
          const angle =
            rotation + (index / characters.length) * Math.PI * 2;

          const x = Math.sin(angle) * radius;
          const y = Math.cos(angle) * 90;

          const depth = (Math.cos(angle) + 1) / 2;

          const scale = 0.55 + depth * 0.75;
          const opacity = 0.35 + depth * 0.65;

          return (
            <motion.a
              key={character.id}
              href={character.link}
              className="circle-item"
              whileHover={{
                scale: scale * 1.08,
                y: y + character.offsetY - 15,
              }}
              style={{
                left: "50%",
                top: "50%",
                x,
                y: y + character.offsetY,
                scale,
                opacity,
                zIndex: Math.round(depth * 100),
              }}
            >
              <img src={character.image} alt={character.title} />
              <h3>{character.title}</h3>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

export default CharacterCarousel;
