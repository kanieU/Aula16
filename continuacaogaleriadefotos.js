import React, { useState, useEffect } from "react";

const GaleriaDeFotos = () => {
  const [fotos, setFotos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const fetchFotos = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=10"); // Pegando apenas 10 imagens
        const data = await response.json();
        setFotos(data);
      } catch (error) {
        console.error("Erro ao buscar fotos:", error);
      } finally {
        setCarregando(false);
      }
    };

    fetchFotos();
  }, []);

  return (
    <div>
      <h2>Galeria de Fotos</h2>
      {carregando ? (
        <p>Carregando fotos...</p>
      ) : (
        <div style={styles.gallery}>
          {fotos.map((foto) => (
            <div key={foto.id} style={styles.card}>
              <img src={foto.thumbnailUrl} alt={foto.title} style={styles.image} />
              <p>{foto.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  gallery: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center"
  },
  card: {
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "8px",
    textAlign: "center",
    width: "150px"
  },
  image: {
    width: "100%",
    borderRadius: "4px"
  }
};

export default GaleriaDeFotos;