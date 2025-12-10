import { NestFactory } from '@nestjs/core';
import { FastifyAdapter,NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { configApiSwagger, configRotateLogger, configSession, LogLevelConsole, publishServer, TipoConfigSession } from '@bbts/teya-webservice-node-lib';
import multipart from '@fastify/multipart';

require('dotenv').config();

async function bootstrapLib(modulo: any) {
  const app: NestFastifyApplication = await NestFactory.create<NestFastifyApplication>(
    modulo,
    new FastifyAdapter(),
    {
      logger: await configRotateLogger()
    }
  );
  
  await app.register(multipart);

  await configSession(app, TipoConfigSession.CLIENTE);
  await configApiSwagger(app);
  await publishServer(app);
}

bootstrapLib(AppModule).catch(err => {
  console.error('Falha ao iniciar o aplicativo:', err);
  process.exit(1);
});
