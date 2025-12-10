import { ApiProperty } from "@nestjs/swagger";
import { IsString, ValidateIf } from "class-validator";

export class TelefoniaDistribuidoLogoffBodyDto {
    @ApiProperty()
    @ValidateIf((a: TelefoniaDistribuidoLogoffBodyDto) => { return a.origemMatricula != null && a.origemRamal == null }, { message: 'Caso o ramal não seja preenchido, a matrícula precisa ser preenchida'})
    @IsString()
    public origemMatricula: string;

    @ApiProperty()
    @ValidateIf((a: TelefoniaDistribuidoLogoffBodyDto) => { return a.origemMatricula == null && a.origemRamal != null }, { message: 'Caso a matrícula não seja preenchido, o ramal precisa ser preenchida'})
    @IsString()
    public origemRamal: string;

    @ApiProperty()
    @IsString()
    public actionId: string;
}