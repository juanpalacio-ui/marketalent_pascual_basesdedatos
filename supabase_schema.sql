-- ESQUEMA DE BASE DE DATOS PARA BRIDGE (SUPABASE / POSTGRESQL)

-- 1. Extensiones (opcional pero recomendado)
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Enumeraciones para tipos de datos específicos
CREATE TYPE user_role AS ENUM ('proponente', 'cazador', 'acreditador');
CREATE TYPE maturity_index AS ENUM ('Concepto', 'MVP', 'Prototipo', 'Producción');
CREATE TYPE challenge_status AS ENUM ('Abierto', 'En Proceso', 'Resuelto');
CREATE TYPE offer_status AS ENUM ('Pendiente', 'Aceptada', 'Rechazada', 'Finalizada');
CREATE TYPE validation_seal AS ENUM ('Verificado', 'Destacado', 'Excelencia');

-- 3. Tabla de Perfiles (Extensión de auth.users de Supabase)
CREATE TABLE perfiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  rol user_role NOT NULL DEFAULT 'proponente',
  nombre_completo TEXT,
  avatar_url TEXT,
  github_url TEXT,
  rating DECIMAL(3,2) DEFAULT 0.0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Tabla de Proyectos (Activos Intelectuales)
CREATE TABLE proyectos (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  id_proponente UUID REFERENCES perfiles(id) ON DELETE CASCADE NOT NULL,
  titulo TEXT NOT NULL,
  tesis TEXT NOT NULL,
  url_despliegue TEXT,
  indice_madurez maturity_index NOT NULL DEFAULT 'Concepto',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. Tabla de Hitos (Bitácora de Evolución)
CREATE TABLE hitos (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  id_proyecto UUID REFERENCES proyectos(id) ON DELETE CASCADE NOT NULL,
  descripcion TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. Tabla de Desafíos (Banco de Problemas Corporativos)
CREATE TABLE desafios (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  id_cazador UUID REFERENCES perfiles(id) ON DELETE CASCADE NOT NULL,
  planteamiento TEXT NOT NULL,
  presupuesto DECIMAL(12,2),
  estado challenge_status NOT NULL DEFAULT 'Abierto',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. Tabla de Ofertas (Mercado)
CREATE TABLE ofertas (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  id_cazador UUID REFERENCES perfiles(id) NOT NULL,
  id_proponente UUID REFERENCES perfiles(id) NOT NULL,
  id_proyecto UUID REFERENCES proyectos(id) NOT NULL,
  monto DECIMAL(12,2) NOT NULL,
  estado offer_status NOT NULL DEFAULT 'Pendiente',
  terminos TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 8. Tabla de Validaciones (Acreditación)
CREATE TABLE validaciones (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  id_acreditador UUID REFERENCES perfiles(id) NOT NULL,
  id_proyecto UUID REFERENCES proyectos(id) NOT NULL,
  sello validation_seal NOT NULL DEFAULT 'Verificado',
  comentarios TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 9. Políticas de Seguridad (RLS - Row Level Security)

-- Habilitar RLS en todas las tablas
ALTER TABLE perfiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE proyectos ENABLE ROW LEVEL SECURITY;
ALTER TABLE hitos ENABLE ROW LEVEL SECURITY;
ALTER TABLE desafios ENABLE ROW LEVEL SECURITY;
ALTER TABLE ofertas ENABLE ROW LEVEL SECURITY;
ALTER TABLE validaciones ENABLE ROW LEVEL SECURITY;

-- Políticas para Perfiles
CREATE POLICY "Perfiles visibles para todos" ON perfiles FOR SELECT USING (true);
CREATE POLICY "Usuarios pueden editar su propio perfil" ON perfiles FOR UPDATE USING (auth.uid() = id);

-- Políticas para Proyectos
CREATE POLICY "Proyectos visibles para todos" ON proyectos FOR SELECT USING (true);
CREATE POLICY "Proponentes pueden crear proyectos" ON proyectos FOR INSERT WITH CHECK (auth.uid() = id_proponente);
CREATE POLICY "Proponentes pueden editar sus proyectos" ON proyectos FOR UPDATE USING (auth.uid() = id_proponente);

-- Políticas para Hitos
CREATE POLICY "Hitos visibles para todos" ON hitos FOR SELECT USING (true);
CREATE POLICY "Proponentes pueden gestionar hitos de sus proyectos" ON hitos FOR ALL USING (
  EXISTS (SELECT 1 FROM proyectos WHERE proyectos.id = hitos.id_proyecto AND proyectos.id_proponente = auth.uid())
);

-- Políticas para Desafíos
CREATE POLICY "Desafíos visibles para todos" ON desafios FOR SELECT USING (true);
CREATE POLICY "Cazadores pueden crear desafíos" ON desafios FOR INSERT WITH CHECK (auth.uid() = id_cazador);

-- Políticas para Ofertas (Privadas entre partes)
CREATE POLICY "Ofertas visibles para involucrados" ON ofertas FOR SELECT USING (
  auth.uid() = id_cazador OR auth.uid() = id_proponente
);

-- 10. Función para crear perfil automáticamente al registrarse en Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.perfiles (id, email, nombre_completo, avatar_url)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
