import { ApiProperty } from "@nestjs/swagger";

export class ClickToCallChamadasRequest {

    @ApiProperty()
    public ramalLogin: string | null;  
    
    @ApiProperty()
    public ramalDestino: string | null;

    @ApiProperty()
    public pin: string | null;
}