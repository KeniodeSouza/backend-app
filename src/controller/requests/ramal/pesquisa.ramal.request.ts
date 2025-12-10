import { ApiProperty } from '@nestjs/swagger';

export class PesquisaRamalRequest {
  @ApiProperty({ description: 'Extension do ramal', required: false })
  extension?: string;

  @ApiProperty({ description: 'UF do ramal', required: false })
  uf?: string;

  @ApiProperty({ description: 'UOR do ramal', required: false })
  uor?: string;

  @ApiProperty({ description: 'Dominio do ramal', required: false })
  dominio?: string;

  @ApiProperty({ description: 'Numero Interno do ramal', required: false })
  numero_interno?: string;

  @ApiProperty({ description: 'Numero Externo do ramal', required: false })
  numero_externo?: string;

  @ApiProperty({ description: 'Origem do ramal', required: false })
  origem?: string;

  @ApiProperty()
  pagina: number;

  @ApiProperty()
  tamanho: number;
}



