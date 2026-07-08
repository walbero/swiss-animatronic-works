function CharacterCard({ image, title }) {
  return (
    <div className="character-card">
      <img src={image} alt={title} />

      <h3>{title}</h3>
    </div>
  );
}

export default CharacterCard;