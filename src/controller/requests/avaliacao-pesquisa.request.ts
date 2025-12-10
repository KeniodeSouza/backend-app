import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";

export class AvaliacaoPesquisaRequest {
  id?: number;

  @ApiProperty()
  @IsNotEmpty({ message: "titulo - nao pode ficar em branco" })
  titulo: string;

  @ApiProperty()
  descricao: string;

  @ApiProperty()
  dataInicial: Date;

  @ApiProperty()
  dataFinal: Date;

  @ApiProperty()
  anonima: boolean;

  @ApiProperty()
  situacao: string;
}





