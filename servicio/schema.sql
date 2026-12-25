CREATE TABLE IF NOT EXISTS progresos (
  alumno TEXT NOT NULL,
  manual TEXT NOT NULL,
  nombre TEXT NOT NULL,
  pasos TEXT NOT NULL,
  actualizado TEXT NOT NULL,
  PRIMARY KEY (alumno, manual)
);
CREATE TABLE IF NOT EXISTS intentos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  alumno TEXT NOT NULL,
  manual TEXT NOT NULL,
  nombre TEXT NOT NULL,
  aciertos INTEGER NOT NULL,
  total INTEGER NOT NULL,
  respuestas TEXT NOT NULL,
  creado TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS intentos_alumno ON intentos (alumno, manual, creado);
CREATE INDEX IF NOT EXISTS intentos_creado ON intentos (creado);
