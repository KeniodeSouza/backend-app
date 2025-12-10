import { ApiProperty } from "@nestjs/swagger";

export class AtualizarDependenciaPagadoraRequest {
    @ApiProperty()
    id_solicitacao: number;

    @ApiProperty()
    uor_pagadora: string;
}