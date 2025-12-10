import { ApiProperty } from "@nestjs/swagger";

export class AlertaUsuarioRequest {

    @ApiProperty()
    public id: number;

    @ApiProperty()
    public filtro: string;
    
    @ApiProperty()
    public pagina: number;

    @ApiProperty()
    public tamanho: number;
    
}