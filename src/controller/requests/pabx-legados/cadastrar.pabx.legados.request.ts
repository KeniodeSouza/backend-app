import { ApiProperty } from "@nestjs/swagger";

export class CadastrareAtualizarPabxLegadosRequest {

    @ApiProperty()
    public matricula: string;  
    
    @ApiProperty()
    public numero_interno: string;

    @ApiProperty()
    public ddr_externo: string;

    @ApiProperty()
    public prefixo: string;

    @ApiProperty()
    public subordinada: string;

    @ApiProperty()
    public uor: string;

    @ApiProperty()
    public id_gateway: string;

    @ApiProperty()
    public nome_dependencia: string;

    @ApiProperty()
    public uf: string;

    @ApiProperty()
    public numero_impessoal: string;
}