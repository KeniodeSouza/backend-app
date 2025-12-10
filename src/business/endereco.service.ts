import { Injectable } from "@nestjs/common";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { EnderecoAdapter } from "./adapter/endereco.adapter";

@Injectable()
export class EnderecoService {

    constructor(private enderecoAdapter: EnderecoAdapter, private logService: LogService) { }

    public async retornaTodasUf(uf?: string): Promise<any[]> {
        return await this.enderecoAdapter.retornaTodasUf(uf);
    }

    public async retornaTodasUfBr(uf?: string): Promise<any> {
        return await this.enderecoAdapter.retornaTodasUfBr(uf);
    }

    public async retornaUfPorDdr(ddr: number): Promise<any> {
        return await this.enderecoAdapter.retornaUfPorDdr(ddr);
    }
}