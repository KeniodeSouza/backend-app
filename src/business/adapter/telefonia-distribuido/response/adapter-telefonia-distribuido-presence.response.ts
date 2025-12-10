import { AdapterAsteriskResponseType } from "../adapter-asterisk-response.type"

export type AdapterTelefoniaDistribuidoPresenceResponse = {
    status: AdapterAsteriskResponseType,
    codigo: number | string,
    mensagem: string,
    data?: any    
}