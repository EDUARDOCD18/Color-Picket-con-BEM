// 1. Seleccionamos los elementos usando las clases BEM
const colorInput = document.querySelector(".picker__input");
const colorPreview = document.querySelector(".picker__preview");
const hexText = document.querySelector(".picker__hex-code");

// 2. Función para actualizar la interfaz
const updateColor = (e) => {
  // Obtenemos el valor hexadecimal del input
  const newColor = e.target.value;

  // Actualizamos el fondo del recuadro
  colorPreview.style.backgroundColor = newColor;

  // Actualizamos el texto hexadecimal (en mayúsculas para mejor estética)
  hexText.textContent = newColor.toUpperCase();

  // Feedback visual opcional: cambiar el color del texto para que combine
  hexText.style.color = newColor;
};

// 3. Escuchamos el evento 'input'
// Este evento se dispara en tiempo real mientras mueves el selector
colorInput.addEventListener("input", updateColor);
