import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { IsBoolean, IsNotEmpty, IsNumber, IsString, ValidateIf } from "class-validator"

export class CentralDTO{
    @ApiPropertyOptional()
    public endereco: string

    @ApiPropertyOptional()
    public usuario: string

    @ApiPropertyOptional()
    public senha: string

    @ApiPropertyOptional()
    public portaAmi: number

    @ApiPropertyOptional()
    public portaHttps: number

    @ApiPropertyOptional()
    public portaRtc: number

    @ApiPropertyOptional()
    public codigoCentral: string

    @ApiProperty()
    public status: number

    @ApiPropertyOptional()
    public dominio: string
}

export class RedeDTO{
    @ApiPropertyOptional()
    public faixaInicio: string

    @ApiPropertyOptional()
    public faixaFim: string

    @ApiPropertyOptional()
    public numeroTronco: string

    @ApiPropertyOptional()
    public uf: string

    @ApiPropertyOptional()
    public ddr: number

    @ApiPropertyOptional()
    public status: boolean

    @ApiPropertyOptional()
    public uor: number
}