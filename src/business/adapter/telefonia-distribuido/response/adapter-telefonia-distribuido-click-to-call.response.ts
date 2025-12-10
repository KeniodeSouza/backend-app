import { AdapterAsteriskResponseType } from "../adapter-asterisk-response.type";

export type AdapterTelefoniaDistribuidoClickToCallResponse = {
    status: AdapterAsteriskResponseType,
    codigo: number | string,
    mensagem: string,
    ramal?: string,
    central?: string,
    call_status?: boolean,
    call_message?: string,
    data?: any,
    action_id?: string,
}