import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, ValidateIf } from "class-validator";

export class TelefoniaDistribuidoLoginBodyDto {
    @ApiProperty()
    @ValidateIf((a: TelefoniaDistribuidoLoginBodyDto) => { return a.origemMatricula != null && a.origemRamal == null }, { message: 'Caso o ramal não seja preenchido, a matrícula precisa ser preenchida'})
    @IsString()
    public origemMatricula: string;

    @ApiProperty()
    @ValidateIf((a: TelefoniaDistribuidoLoginBodyDto) => { return a.origemMatricula == null && a.origemRamal != null }, { message: 'Caso a matrícula não seja preenchido, o ramal precisa ser preenchida'})
    @IsString()
    public origemRamal: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    public origemPin: string;

    @ApiProperty()
    @IsString()
    public actionId: string;
}