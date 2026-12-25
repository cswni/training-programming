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
-- alumno es 'github:<id numérico>': no cambia aunque la persona cambie su usuario.
-- entradas guarda inicios de sesión a medias; sesiones, los activos. Solo se guardan hashes.
CREATE TABLE IF NOT EXISTS entradas (
  id TEXT PRIMARY KEY,
  reto TEXT NOT NULL,
  manual TEXT NOT NULL,
  github_id INTEGER,
  usuario TEXT,
  expira TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sesiones (
  id TEXT PRIMARY KEY,
  github_id INTEGER NOT NULL,
  usuario TEXT NOT NULL,
  expira TEXT NOT NULL
);
