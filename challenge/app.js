document.addEventListener('DOMContentLoaded', () => {
  const nombreInput = document.getElementById('nombreInput');
  const agregarBtn = document.getElementById('agregarBtn');
  const sortearBtn = document.getElementById('sortearBtn');
  const listaNombres = document.getElementById('listaNombres');
  const resultado = document.getElementById('resultado');
  const mensajeError = document.getElementById('mensajeError');

  let nombres = [];

  function mostrarNombres() {
    listaNombres.innerHTML = '';
    nombres.forEach((n, index) => {
      const li = document.createElement('li');
      li.textContent = n;

      const btnEliminar = document.createElement('button');
      btnEliminar.textContent = '✖';
      btnEliminar.type = 'button';
      btnEliminar.addEventListener('click', () => {
        nombres.splice(index, 1);
        mostrarNombres();
      });

      li.appendChild(btnEliminar);
      listaNombres.appendChild(li);
    });
  }

  function limpiarMensajes() {
    resultado.textContent = '';
    mensajeError.textContent = '';
  }

  agregarBtn.addEventListener('click', () => {
    limpiarMensajes();
    const nombre = nombreInput.value.trim();
    if (nombre === '') {
      alert('Por favor, ingrese un nombre válido.');
      mensajeError.textContent = '⚠️ Error: nombre vacío. Ingresa un nombre válido.';
      return;
    }
    nombres.push(nombre);
    nombreInput.value = '';
    nombreInput.focus();
    mostrarNombres();
  });

  sortearBtn.addEventListener('click', () => {
    limpiarMensajes();
    if (nombres.length === 0) {
      alert('Agrega al menos un nombre antes de sortear.');
      mensajeError.textContent = '⚠️ No hay nombres para sortear.';
      return;
    }
    const indiceAleatorio = Math.floor(Math.random() * nombres.length);
    const elegido = nombres[indiceAleatorio];
    resultado.textContent = '🎉 El amigo secreto es: ' + elegido + ' 🎉';
  });

  nombreInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      agregarBtn.click();
    }
  });
});
