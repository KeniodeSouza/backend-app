import { ApiProperty } from "@nestjs/swagger";

export class VincularNumeroImpessoalRequest {

    @ApiProperty()
    public idTelefoneImpessoal: string | null;  
    
    @ApiProperty()
    public numeroInterno: string | null;
}