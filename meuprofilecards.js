import React from "react";

const ProfileCard = ({ nome, bio, imagemUrl }) => {
  return (
    <div style={styles.card}>
      <img src={imagemUrl} alt={`Foto de ${nome}`} style={styles.image} />
      <h2>{nome}</h2>
      <p>{bio}</p>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "20px",
    width: "250px",
    textAlign: "center",
    boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
  },
  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover"
  }
};

export default ProfileCard;

