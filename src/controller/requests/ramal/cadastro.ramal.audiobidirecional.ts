import { ApiProperty } from '@nestjs/swagger';
import { TipoRamalEnum } from './enum/tipo-ramal.enum';

export class CadastroRamalAudioBidirecionalRequest {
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

  @ApiProperty({ description: 'DDR do ramal' })
  ddr: number;

  @ApiProperty({ description: 'UF do ramal' })
  uf: string;

  @ApiProperty({ description: 'Prefixo do ramal' })
  prefixo: number;

  @ApiProperty({ description: 'UOR do ramal' })
  uor: string;
}



