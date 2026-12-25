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
};
