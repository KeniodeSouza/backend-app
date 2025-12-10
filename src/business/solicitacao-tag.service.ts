import { Injectable } from "@nestjs/common";
import { LogService } from "@bbts/teya-webservice-node-lib";
import { TagAdapter } from "./adapter/solicitacao-servico/tag.adapter";
import { promises } from "dns";

@Injectable()
export class SolicitacaoTagService {

  constructor(private tagAdapter: TagAdapter, private logService: LogService) { }

  public async listarTags(page: number, limit: number): Promise<any> {
    return await this.tagAdapter.listarTags(page,limit);
  }

  public async listarTagById(id: number): Promise<any> {
    return await this.tagAdapter.listarTagById(id);
  }
 
  public async cadastrarTag(dados: any): Promise<any> {
    return await this.tagAdapter.cadastarTag(dados);
  }

  public async editarTag(id: number, dados: any): Promise<any>{
    return await this.tagAdapter.editarTag(id, dados);
  }

  public async alterarStatus(id: number, dados: any): Promise<any>{
    return await this.tagAdapter.alterarStatus(id, dados);
  }


}
