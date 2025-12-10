import { AdapterAsteriskResponseType } from "../adapter-asterisk-response.type"

export type AdapterTelefoniaDistribuidoLoginResponse = {
    status: AdapterAsteriskResponseType,
    codigo: number | string,
    mensagem: string,
    data?: any,
    centralCodigo?: string,
}