
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";
export class CadastrarSolicitacaoRequest {    

  @ApiProperty()
  @IsNotEmpty({ message: "id_tipo_atendimento não pode ficar vazio"})
  id_tipo_atendimento: number;

  @ApiProperty()
  @IsNotEmpty({ message: "matricula_solicitacao não pode ficar vazio"})
  matricula_solicitacao: string;
  
}

export class FiltroSolicitacaoRequest {
  @ApiProperty()
  codOrigem: string | null;
  
  @ApiProperty()
  dependencia: string | null;

  @ApiProperty()
  prefixo: string | null;

  @ApiProperty()
  sb: string | null;

  @ApiProperty()
  uor: string | null;

  @ApiProperty()
  dataInicio: string | null;

  @ApiProperty()
  dataFim: string | null;

  @ApiProperty()
  tag: string | null;

  @ApiProperty()
  faseSituacao: string | null;

  @ApiProperty()
  atendimento: string | null;

  @ApiProperty()
  pendencia: boolean | null;
}

