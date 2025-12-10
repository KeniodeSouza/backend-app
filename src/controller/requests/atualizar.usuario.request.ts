import { ApiProperty } from "@nestjs/swagger";

export class AtualizarUsuarioRequest {

    @ApiProperty()
    public matricula: string;    

    @ApiProperty()
    public perfil: number;

    @ApiProperty()
    public ativo: boolean;

    @ApiProperty()
    public uor: string;
}