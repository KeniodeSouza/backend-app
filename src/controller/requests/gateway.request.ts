import { ApiProperty } from "@nestjs/swagger";


export class GatewayRequest {

    @ApiProperty() 
    gateway: string;

    @ApiProperty() 
    username: string;

    @ApiProperty() 
    password: string;

    @ApiProperty() 
    from_user: string;

    @ApiProperty() 
    from_domain: string;

    @ApiProperty() 
    proxy: string;

    @ApiProperty() 
    realm: string;

    @ApiProperty() 
    expire_seconds: number;

    @ApiProperty()  
    register: string;

    @ApiProperty() 
    retry_seconds: number;

    @ApiProperty()  
    context: string;

    @ApiProperty() 
    profile: string;

    @ApiProperty() 
    enabled: string;

    @ApiProperty() 
    description: string;

    @ApiProperty() 
    distinct_to: string;

    @ApiProperty() 
    auth_username: string;

    @ApiProperty() 
    extension: string;

    @ApiProperty() 
    register_transport: string;

    @ApiProperty() 
    register_proxy: string;

    @ApiProperty() 
    outbound_proxy: string;

    @ApiProperty() 
    caller_id_in_from: string;

    @ApiProperty() 
    supress_cng: string;

    @ApiProperty() 
    sip_cid_type: string;

    @ApiProperty() 
    codec_prefs: string;

    @ApiProperty() 
    extension_in_contact: string;

    @ApiProperty() 
    ping: string;

    @ApiProperty() 
    ping_min: string;

    @ApiProperty() 
    ping_max: string;

    @ApiProperty() 
    channels: number;

    @ApiProperty()
    hostname: string;

    @ApiProperty() 
    domain_uuid: string;
    
}