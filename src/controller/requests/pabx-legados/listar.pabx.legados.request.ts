import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional, Matches } from "class-validator";
import { Transform } from "class-transformer";

export class listarPabxLegadosRequest {

    @ApiProperty()
    @IsString()
    @IsOptional()
    public matricula?: string;  
    
    @ApiProperty()
    @IsString()
    @IsOptional()
    public numero_interno?: string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    public ddr_externo?: string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    public prefixo?: string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    public subordinada?: string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    public uor?: string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    public id_gateway?: string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    @Transform(({ value }) => value.toUpperCase())
    public nome_dependencia?: string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    @Transform(({ value }) => value.toUpperCase())
    public uf?: string;

    @ApiProperty()
    @IsString()
    @IsOptional()
    public numero_impessoal?: string;
}