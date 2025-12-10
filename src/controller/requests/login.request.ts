import { ApiProperty } from "@nestjs/swagger";

export class LoginRequest {

    @ApiProperty()
    public tipoLogin: string;

    @ApiProperty()
    public usuario: string;

    @ApiProperty()
    public token: string;
    
}