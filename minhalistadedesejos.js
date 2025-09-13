import React from "react";

const desejos = ["Viajar para o Japão", "Aprender a programar games", "Comer pizza"];

const ListaDesejos = () => {
  return (
    <ul>
      {desejos.map((desejo, index) => (
        <li key={index}>{desejo}</li>
      ))}
    </ul>
  );
};

export default ListaDesejos;

