import { ApiProperty } from "@nestjs/swagger";

export class MensagemVozRequest {

    @ApiProperty()
    public ramalAudioBidirecional: string;

    @ApiProperty()
    public callerIdNumber: string;

    @ApiProperty()
    public codigoDeCliente: string;

    @ApiProperty()
    public duracaoMaxima: string;

    @ApiProperty()
    public mensagem: string;
    
}