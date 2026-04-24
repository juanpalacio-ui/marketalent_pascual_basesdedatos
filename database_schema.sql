-- SCRIPT DE BASE DE DATOS PARA SUPABASE (POSTGRESQL)
-- Proyecto: Bridge - Academia-Industry Marketplace

-- 1. Tabla de Proponentes (Desarrolladores/Academia)
CREATE TABLE proponentes (
    id_proponente UUID PRIMARY KEY DEFAULT auth.uid(),
    correo_electronico TEXT UNIQUE NOT NULL,
    url_github TEXT,
    rating_confianza FLOAT DEFAULT 0.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 2. Tabla de Proyectos (Activos Intelectuales)
CREATE TABLE proyectos (
    id_proyecto UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_proponente UUID REFERENCES proponentes(id_proponente) ON DELETE CASCADE,
    titulo_activo VARCHAR(255) NOT NULL,
    tesis_narrativa TEXT NOT NULL,
    url_despliegue TEXT,
    indice_madurez VARCHAR(50) DEFAULT 'Concepto', -- Concepto, MVP, Prototipo, Producción
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 3. Tabla de Hitos (Bitácora de Evolución)
CREATE TABLE hitos (
    id_hito UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_proyecto UUID REFERENCES proyectos(id_proyecto) ON DELETE CASCADE,
    descripcion_cambio TEXT NOT NULL,
    marca_temporal TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 4. Tabla de Acreditadores (Mentores/Validadores)
CREATE TABLE acreditadores (
    id_acreditador UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    correo_electronico TEXT UNIQUE NOT NULL,
    nivel_seniority VARCHAR(50),
    especialidad_tecnica VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 5. Tabla de Validaciones (Certificaciones)
CREATE TABLE validaciones (
    id_validacion UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_acreditador UUID REFERENCES acreditadores(id_acreditador),
    id_proyecto UUID REFERENCES proyectos(id_proyecto) ON DELETE CASCADE,
    sello_confianza VARCHAR(100), -- Verificado, Destacado, Excelencia
    comentarios_retroalimentacion TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 6. Tabla de Cazadores (Empresas/Industria)
CREATE TABLE cazadores (
    id_cazador UUID PRIMARY KEY DEFAULT auth.uid(),
    correo_electronico TEXT UNIQUE NOT NULL,
    nombre_empresa VARCHAR(255) NOT NULL,
    sector_industrial VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 7. Tabla de Desafios (Banco de Problemas Corporativos)
CREATE TABLE desafios (
    id_desafio UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_cazador UUID REFERENCES cazadores(id_cazador) ON DELETE CASCADE,
    planteamiento_problema TEXT NOT NULL,
    presupuesto_estimado DECIMAL(12, 2),
    estado_desafio VARCHAR(50) DEFAULT 'Abierto', -- Abierto, En Proceso, Resuelto
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- 8. Tabla de Ofertas (Transacciones/Adquisiciones)
CREATE TABLE ofertas (
    id_oferta UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_cazador UUID REFERENCES cazadores(id_cazador),
    id_proponente UUID REFERENCES proponentes(id_proponente),
    id_proyecto UUID REFERENCES proyectos(id_proyecto),
    monto_propuesto DECIMAL(12, 2),
    estado_oferta VARCHAR(50) DEFAULT 'Pendiente', -- Pendiente, Aceptada, Rechazada, Finalizada
    terminos_colaboracion TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW())
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE proponentes ENABLE ROW LEVEL SECURITY;
ALTER TABLE proyectos ENABLE ROW LEVEL SECURITY;
ALTER TABLE hitos ENABLE ROW LEVEL SECURITY;
ALTER TABLE acreditadores ENABLE ROW LEVEL SECURITY;
ALTER TABLE validaciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE cazadores ENABLE ROW LEVEL SECURITY;
ALTER TABLE desafios ENABLE ROW LEVEL SECURITY;
ALTER TABLE ofertas ENABLE ROW LEVEL SECURITY;

-- Políticas básicas de ejemplo (Supabase)
CREATE POLICY "Proyectos visibles para todos" ON proyectos FOR SELECT USING (true);
CREATE POLICY "Proponentes pueden editar sus proyectos" ON proyectos FOR ALL USING (auth.uid() = id_proponente);
