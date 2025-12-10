import { ApiProperty } from "@nestjs/swagger";

export class DesvincularNumeroImpessoalRequest {

    @ApiProperty()
    public id: string | null;    
}