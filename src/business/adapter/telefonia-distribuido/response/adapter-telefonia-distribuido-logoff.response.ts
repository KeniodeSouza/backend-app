import { AdapterAsteriskResponseType } from "../adapter-asterisk-response.type"

export type AdapterTelefoniaDistribuidoLogoffResponse = {
    status: AdapterAsteriskResponseType,
    codigo: number | string,
    mensagem: string,
    data?: any    
}