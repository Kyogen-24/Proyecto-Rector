import { EjeId } from '@/config/ejes';

export type Eje = {
  id: EjeId | string;
  nombre: string;
  descripcion: string;
};

export type Propuesta = {
  id: string;
  ejeId: EjeId | string;
  listaId: string; // FK lógica hacia Lista (slug)
  titulo: string;
  descripcion: string;
};
