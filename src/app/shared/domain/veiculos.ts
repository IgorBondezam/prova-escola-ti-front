import { Acessorios } from './acessorios';

export interface Veiculo {
  id: number;
  modelo: string;
  anoFabricacao: number;
  placa: string;
  acessorios: Acessorios[];
}
