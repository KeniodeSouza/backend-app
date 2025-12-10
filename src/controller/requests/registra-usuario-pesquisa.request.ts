
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class RegistraUsuarioPesquisaRequest {

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty({ message: "idPergunta - nao pode ficar em branco" })
  idPesquisa: number;

  @ApiProperty()
  @IsNotEmpty({ message: "matricula - nao pode ficar em branco" })
  matricula: string;

}
