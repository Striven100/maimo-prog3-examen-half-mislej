'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function page() {
  const [showImage, setShowImage] = useState(false);

    function Click() {
      setShowImage(true)
  }

  const hobbies = [
{tittle: "Animación", por: " 20%"},
{tittle: "Diseño de experiencia de usuario (UX)", por: " 80%"},
{tittle: "Diseño de presentaciones", por: " 70%"},
{tittle: "Diseño gráfico", por: " 60%"},
{tittle: "Diseño publicitario", por: " 50%"},
{tittle: "Diseño web", por: " 50%"},
{tittle: "Edición de vídeo", por: " 70%"},
{tittle: "Ilustración", por: " 70%"},
{tittle: "Investigación de experiencia de usario", por:" 80%"},
{tittle: "Desarrollo web", por: " 60%"}
  ]

  return (
    <div className='max-w-[1200px] rounded-lg my-8 mx-auto pt-11 bg-sky-900 text-white'>
      <div class='grid '>
        <div class='image_container rounded-lg overflow-hidden shadow-md col_4 p-5 '>
        <h1>Tobias Mislej</h1>
        {!showImage && <button onClick={Click}>Ver Imagen</button>}
        {showImage && 
        <Image
          src="/foto.jpg"
          alt="tobias"
          width={500}
          height={750}
          className="object-cover w-full h-72 mt-5 rounded-lg"
        />}
        </div>
        <div class='content_container col_6 '>
         <p> ¡Hola!
Soy Tobías Mislej, estudio Tecnología Multimedial en la Universidad Maimónides, tengo una base en Diseño Industrial y un recorrido bastante diverso en el mundo del diseño y la producción digital.
        </p>
        <p url="www.linkedin.com/in/tobias-mislej">www.linkedin.com/in/tobias-mislej</p>
        {hobbies.map(g => (
                  <span className="px-3 py-1 bg-gray-700 rounded-full text-sm">{g.tittle}{g.por}</span>
                ))}
        </div>
      </div>
    </div>
  );
}
