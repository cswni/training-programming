// Clave de respuestas. Los ids coinciden con el quiz de cada manual (manuales/<manual>/index.html).
export const QUIZZES = {
  'llaves-ssh-github': {
    titulo: 'Crea y configura tus llaves SSH en GitHub',
    pasos: 7,
    preguntas: {
      companero: { correcta: 'b', releer: 'Cuida tu llave' },
      listado: { correcta: 'c', releer: 'Paso 2' },
      sobrescribir: { correcta: 'a', releer: 'Paso 3' },
      invisible: { correcta: 'b', releer: 'Paso 3' },
      config: { correcta: 'a', releer: 'Paso 4' },
      portapapeles: { correcta: 'c', releer: 'Paso 5' },
      huella: { correcta: 'b', releer: 'Paso 6' },
      exito: { correcta: 'a', releer: 'Paso 6' },
      direccion: { correcta: 'c', releer: 'Paso 7' },
      perdida: { correcta: 'a', releer: 'Cuida tu llave' },
    },
  },
  'primer-repositorio-git': {
    titulo: 'Crea tu primer repositorio Git y súbelo a GitHub',
    pasos: 7,
    preguntas: {
      preparado: { correcta: 'a', releer: 'Paso 4' },
      estado: { correcta: 'c', releer: 'Paso 4' },
      identidad: { correcta: 'b', releer: 'Paso 1' },
      ubicacion: { correcta: 'b', releer: 'Si algo falla' },
      vacio: { correcta: 'a', releer: 'Paso 5' },
      remoto: { correcta: 'c', releer: 'Paso 6' },
      sinred: { correcta: 'a', releer: 'Paso 7' },
      diferencia: { correcta: 'b', releer: 'Paso 7' },
      rechazado: { correcta: 'c', releer: 'Si algo falla' },
      secreto: { correcta: 'b', releer: 'Cuida tu repositorio' },
    },
  },
};
