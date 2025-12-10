import { ApiProperty } from "@nestjs/swagger";
import { IsOptional } from "class-validator";

export class AvaliacaoRespostaRequest {
  @ApiProperty()
  @IsOptional()
  id?: number;

  @ApiProperty()
  texto: string;

  @ApiProperty()
  data: Date;

  @ApiProperty()
  valor: number;

  @ApiProperty()
  perguntaId: number;

  @ApiProperty()
  usuarioMatricula: string;
  
}
