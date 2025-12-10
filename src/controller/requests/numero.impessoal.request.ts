import { ApiProperty } from "@nestjs/swagger";

export class NumeroImpessoalRequest {

    @ApiProperty()
    public id: string | null;

    @ApiProperty()
    public chave: string | null;

    @ApiProperty()
    public local: number | null;

    @ApiProperty()
    public dominioUuid: string | null;

    @ApiProperty()
    public numeroInterno: string | null;

    @ApiProperty()
    public numeroExterno: string | null;

    @ApiProperty()
    public uor: string | null;

    @ApiProperty()
    public uf: string | null;

    @ApiProperty()
    public categoria: string | null;
    
}