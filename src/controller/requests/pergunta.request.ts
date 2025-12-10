import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsNumber } from "class-validator";

export class PerguntaRequest {

  id?: number;

  @ApiProperty()
  @IsNotEmpty({ message: "titulo - nao pode ficar em branco" })
  descricao: string;

  @ApiProperty()
  parametroInicio: string;

  @ApiProperty()
  parametroFim: string;

  @ApiProperty()
  @IsBoolean({ message: "complementar - e do tipo boolean" })
  complementar: boolean;

  @ApiProperty()
  descricaoComplementar: string;

  @ApiProperty()
  condicaoTexto: string;

  @ApiProperty()
  @IsNumber({}, { message: "condicaoValor - e do tipo number" })
  condicaoValor: number;

  @ApiProperty()
  @IsNumber({}, { message: "pesquisaId - e do tipo number" })
  pesquisaId: number;
}
