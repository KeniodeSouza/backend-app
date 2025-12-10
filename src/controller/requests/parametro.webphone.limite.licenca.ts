import { ApiProperty } from "@nestjs/swagger";

export class ParametroWebphoneLimiteLicencaRequest {

    @ApiProperty()
    public limiteLicenca: number;
}