import { CentralDTO, RedeDTO } from 'src/controller/requests/telefonia-distribuido/rede-pvv.dto';
import { RedePvvAdapter } from './adapter/telefonia-distribuido/rede-pvv.adapter';
import { Injectable } from "@nestjs/common";

@Injectable()
export class RedePvvService {

    constructor(private adapter: RedePvvAdapter){}

    public async retornarCentralPorUor(uor: number){
        return this.adapter.retornarCentralPorUor(uor);
    }

    public async salvarCentral(dto: CentralDTO, uor: number){
        return this.adapter.salvarCentral(dto, uor);
    }

    public async retornarRedesPorUor(uor: number, pagina = 1, tamanho = 10){
        return this.adapter.retornarRedesPorUor(uor, pagina, tamanho);
    }

    public async cadastrarRede(dto: RedeDTO){
        return this.adapter.cadastrarRede(dto);

    }

    public async editarRede(id: number, dto: RedeDTO){
        return this.adapter.editarRede(id, dto);
    }
}