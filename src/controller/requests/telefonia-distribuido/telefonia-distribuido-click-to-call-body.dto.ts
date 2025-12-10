import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, ValidateIf } from "class-validator";

export class TelefoniaDistribuidoClickToCallBodyDto {
    @ApiProperty()
    @ValidateIf((a: TelefoniaDistribuidoClickToCallBodyDto) => { return a.origemMatricula != null && a.origemRamal == null }, { message: 'Caso o ramal não seja preenchido, a matrícula precisa ser preenchida'})
    @IsString()
    public origemMatricula: string;

    @ApiProperty()
    @ValidateIf((a: TelefoniaDistribuidoClickToCallBodyDto) => { return a.origemMatricula == null && a.origemRamal != null }, { message: 'Caso a matrícula não seja preenchido, o ramal precisa ser preenchida'})
    @IsString()
    public origemRamal: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    public destinoNumero: string;

    @ApiProperty()
    @IsString()
    public actionId: string;
}