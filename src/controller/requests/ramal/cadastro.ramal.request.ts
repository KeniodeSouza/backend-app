import { ApiProperty } from '@nestjs/swagger';
import { TipoGravacaoEnum } from './enum/tipo-gravacao.enum';
import { TipoRamalEnum } from './enum/tipo-ramal.enum';

export class CadastroRamalRequest {
  @ApiProperty({ enum: TipoRamalEnum, description: 'Tipo do Ramal' })
  tipo: TipoRamalEnum;

  @ApiProperty({ description: 'Extension do ramal' })
  extension: string;

  @ApiProperty({ description: 'UUID do Dominio do ramal' })
  dominioUuid: string;

  @ApiProperty({ description: 'Senha telefônica do ramal' })
  senha: string;

  @ApiProperty({ description: 'Tronco do ramal' })
  tronco: number;

  @ApiProperty({ description: 'Número externo do ramal' })
  numero_externo: number;

  @ApiProperty({ description: 'Escolha se deseja ou não ocultar o nome do diretório' })
  diretorio_visivel: boolean;

  @ApiProperty({ description: 'Escolha se deseja ou não ocultar o nome do diretório', required: false })
  nome_chamador_efetivo?: string;

  @ApiProperty({ description: 'Escolha se deseja ou não ocultar o nome do diretório', required: false })
  nome_saida_efetivo?: string;

  @ApiProperty({ description: 'Escolha se deseja anunciar o ramal quando chamando o diretório' })
  diretorio_ramal_visivel: boolean;

  @ApiProperty({ description: 'DDR do ramal' })
  ddr: number;

  @ApiProperty({ description: 'UF do ramal' })
  uf: string;

  @ApiProperty({ description: 'Prefixo do ramal' })
  prefixo: number;

  @ApiProperty({ description: 'UOR do ramal' })
  uor: string;

  @ApiProperty({ description: 'Defina o estado do ramal.' })
  ativo: boolean;

  @ApiProperty({ description: 'Defina o estado da função siga-me.' })
  siga_me: boolean;

  @ApiProperty({ description: 'Defina o estado da função encaminhar todas as chamadas.' })
  encaminhar_chamada_todas: boolean;

  @ApiProperty({ description: 'Defina o estado da função encaminhar chamadas ocupadas.' })
  encaminhar_chamada_ocupado: boolean;

  @ApiProperty({ description: 'Defina o estado da função encaminhar chamadas sem resposta.' })
  encaminhar_chamada_sem_resposta: boolean;

  @ApiProperty({ description: 'Defina o estado da função encaminhar chamadas sem registro.' })
  encaminhar_chamada_sem_registro: boolean;

  @ApiProperty({ description: 'Número para encaminhar todas as chamadas.', required: false })
  encaminhar_chamada_todas_numero?: string;

  @ApiProperty({ description: 'Número para encaminhar chamadas ocupadas.', required: false })
  encaminhar_chamada_ocupado_numero?: string;

  @ApiProperty({ description: 'Número para encaminhar chamadas sem resposta.', required: false })
  encaminhar_chamada_sem_resposta_numero?: string;

  @ApiProperty({ description: 'Número para encaminhar chamadas sem registro.', required: false })
  encaminhar_chamada_sem_registro_numero?: string;

  @ApiProperty({ description: 'Grupo de ligação do ramal' })
  grupo_ligacao: string;

  @ApiProperty({ enum: TipoGravacaoEnum, description: 'Selecione o que gravar localmente, entrada, saída ou todas as chamadas' })
  gravacao: TipoGravacaoEnum;

  @ApiProperty({ description: 'Descrição do ramal' })
  descricao: string;

  @ApiProperty({ description: 'Apelido numérico do ramal', required: false })
  apelido_numerico?: number;

  @ApiProperty({ description: 'Número interno do ramal', required: false })
  numero_interno?: number;

  @ApiProperty({ description: 'Primeiro nome do diretório do ramal', required: false })
  diretorio_primeiro_nome?: string;

  @ApiProperty({ description: 'Ultimo nome do diretório do ramal', required: false })
  diretorio_ultimo_nome?: string;

  @ApiProperty({ description: 'Categoria de ligação do ramal', required: false })
  categoria_ligacao?: string;

  @ApiProperty({ description: 'Timeout da chamada do ramal', required: false })
  timeout_ligacao?: number;

  @ApiProperty({ description: 'Defina o estado da função não perturbe.' })
  nao_perturbe: boolean;
}



