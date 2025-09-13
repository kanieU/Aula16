import React from "react";
import ProfileCard from "./ProfileCard";

const perfis = [
  {
    id: 1,
    nome: "João Silva",
    bio: "Desenvolvedor apaixonado por tecnologia e inovação.",
    imagemUrl: "https://via.placeholder.com/150"
  },
  {
    id: 2,
    nome: "Maria Souza",
    bio: "Designer criativa que ama criar experiências incríveis.",
    imagemUrl: "https://via.placeholder.com/150"
  },
  {
    id: 3,
    nome: "Carlos Pereira",
    bio: "Engenheiro de software focado em soluções eficientes.",
    imagemUrl: "https://via.placeholder.com/150"
  }
];

const App = () => {
  return (
    <div>
      <h1>Perfis</h1>
      {perfis.map((perfil) => (
        <ProfileCard 
          key={perfil.id} 
          nome={perfil.nome} 
          bio={perfil.bio} 
          imagemUrl={perfil.imagemUrl} 
        />
      ))}
    </div>
  );
};

export default App;