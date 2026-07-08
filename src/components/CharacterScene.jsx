import { Canvas } from "@react-three/fiber";

function CharacterScene() {
  return (
    <div className="character-scene">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={2} />

        <mesh rotation={[0.5, 0.5, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="gold" />
        </mesh>
      </Canvas>
    </div>
  );
}

export default CharacterScene;