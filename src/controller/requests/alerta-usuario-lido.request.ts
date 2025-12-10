import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";

export class AlertaUsuarioLidoRequest {

    @ApiProperty()
    @IsNotEmpty()
    public ids: number[];
    
}