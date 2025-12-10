import { Injectable } from "@nestjs/common";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { ClickToCallChamadasRequest } from "src/controller/requests/click-to-call-chamadas.request";
import { AutenticacaoService } from "./autenticacao.service";
import { TelefoniaApiAdapter } from "./adapter/telefonia-api.adapter";

@Injectable()
export class ClickToCallService {

    constructor(private telefoniaApiAdapter: TelefoniaApiAdapter,
                private autenticacaoService: AutenticacaoService,
                private logService: LogService) { }

    public async retornarPin(): Promise<any> {
        return await [{
            pin: this.gerarPin()
        }]
    }

    private gerarPin(): string {
        const pin = Math.floor(Math.random() * 9999) + 1;
        return pin.toString().padStart(4, '0');
    }

    public async login(clickToCallChamadasRequest: ClickToCallChamadasRequest): Promise<any[]> {
        return null;
    }

    public async logout(clickToCallChamadasRequest: ClickToCallChamadasRequest): Promise<any[]> {
        return null;
    }

    public async chamadas(clickToCallChamadasRequest: ClickToCallChamadasRequest): Promise<any[]> {
        return null;
    }

    public async presence(ramal: string): Promise<any[]> {
        return null;
    }
}