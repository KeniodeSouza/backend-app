
import { ApiProperty } from "@nestjs/swagger";

export class FiltroServicoRequest {
  @ApiProperty()
  nome: string | null;

  @ApiProperty()
  flg_fisica: boolean | null;

  @ApiProperty()
  flg_nuvem: boolean | null;

  @ApiProperty()
  flg_vigente: boolean | null;
}

export class ServicoRequest {
  @ApiProperty()
  nome: string;

  @ApiProperty()
  flg_fisica: boolean = false;

  @ApiProperty()
  flg_nuvem: boolean = false;

  @ApiProperty()
  flg_vigente: boolean;
}

export class AtualizarServicoRequest {
  @ApiProperty()
  id: number;

  @ApiProperty()
  flg_fisica: boolean = false;

  @ApiProperty()
  flg_nuvem: boolean = false;
}

export class EncerrarServicoRequest {
  @ApiProperty()
  id: number;

  @ApiProperty()
  data_encerramento: string;

  @ApiProperty()
  motivo: string;
}

export class ServicoValorRequest {
  @ApiProperty()
  id_servico: number;

  @ApiProperty()
  data_inicio: string;

  @ApiProperty()
  data_fim: string;

  @ApiProperty()
  quantidade: number;

  @ApiProperty()
  valor: string;

  @ApiProperty()
  flg_repactuacao: boolean = false;

  @ApiProperty()
  flg_vigente: boolean = true;
}

export class InativarServicoValorRequest {
  @ApiProperty()
  id: number;

  @ApiProperty()
  motivo: string;
}
