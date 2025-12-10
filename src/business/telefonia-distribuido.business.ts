import { Injectable } from "@nestjs/common";
import { TelefoniaDistribuidoPresenceQueryDto } from "src/controller/requests/telefonia-distribuido/telefonia-distribuido-presence-query.dto";
import { TelefoniaDistribuidoAdapter } from "./adapter/telefonia-distribuido/telefonia-distribuido.adapter";
import { TelefoniaDistribuidoLogoffBodyDto } from "src/controller/requests/telefonia-distribuido/telefonia-distribuido-logoff-body.dto";
import { TelefoniaDistribuidoLoginBodyDto } from "src/controller/requests/telefonia-distribuido/telefonia-distribuido-login-body.dto";
import { TelefoniaDistribuidoClickToCallBodyDto } from "src/controller/requests/telefonia-distribuido/telefonia-distribuido-click-to-call-body.dto";

@Injectable()
export class TelefoniaDistribuidoBusiness {
    constructor(private adapter: TelefoniaDistribuidoAdapter) { }

    public async presence(query: TelefoniaDistribuidoPresenceQueryDto) {
        return await this.adapter.presence(query)
    }

    public async clickToCall(body: TelefoniaDistribuidoClickToCallBodyDto) {
        return await this.adapter.clickToCall(body)
    }

    public async login(body: TelefoniaDistribuidoLoginBodyDto) {
        return await this.adapter.login(body)
    }

    public async logoff(body: TelefoniaDistribuidoLogoffBodyDto) {
        return await this.adapter.logoff(body)
    }

    public async pin() {
        return await this.adapter.pin()
    }

    public async actionId() {
        return await this.adapter.actionId()
    }
}