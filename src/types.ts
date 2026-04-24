export type UserRole = 'proponente' | 'cazador' | 'acreditador';

export interface Proponente {
  id: string;
  email: string;
  githubUrl?: string;
  rating: number;
}

export interface Proyecto {
  id: string;
  idProponente: string;
  titulo: string;
  tesis: string;
  urlDespliegue?: string;
  indiceMadurez: 'Concepto' | 'MVP' | 'Prototipo' | 'Producción';
  createdAt: string;
}

export interface Hito {
  id: string;
  idProyecto: string;
  descripcion: string;
  timestamp: string;
}

export interface Desafio {
  id: string;
  idCazador: string;
  planteamiento: string;
  presupuesto: number;
  estado: 'Abierto' | 'En Proceso' | 'Resuelto';
  createdAt: string;
}

export interface Oferta {
  id: string;
  idCazador: string;
  idProponente: string;
  idProyecto: string;
  monto: number;
  estado: 'Pendiente' | 'Aceptada' | 'Rechazada' | 'Finalizada';
  terminos?: string;
  createdAt: string;
}

export interface Validacion {
  id: string;
  idAcreditador: string;
  idProyecto: string;
  sello: 'Verificado' | 'Destacado' | 'Excelencia';
  comentarios: string;
  createdAt: string;
}
