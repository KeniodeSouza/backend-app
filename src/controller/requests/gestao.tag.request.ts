
import { ApiProperty } from "@nestjs/swagger";

export class EditarTagRequest {
  @ApiProperty()
  nome: string;

  @ApiProperty()
  descricao: string;

  @ApiProperty()
  autor: string;
}

export class CadastrarTagRequest {
  @ApiProperty()
  nome: string;

  @ApiProperty()
  autor: string;

  @ApiProperty()
  descricao: string;

  @ApiProperty()
  ativa: boolean;

}

export class StatusTagRequest {
  @ApiProperty()
  ativa: boolean;

}

