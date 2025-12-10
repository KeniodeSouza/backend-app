FROM node:22.9-bullseye as node

ENV NODE_OPTIONS="--dns-result-order=ipv4first"
ENV NODE_ENV production
ARG env=production

RUN mkdir -p ~/.ssh

RUN apt-get clean && \
    apt-get update && \
    DEBIAN_FRONTEND=noninteractive apt-get install -qq -y \
    zip unzip vim curl wget iputils-ping telnet dumb-init \
    --no-install-recommends

ENV TZ=America/Sao_Paulo
RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone

WORKDIR /app

RUN npm install -g npm@latest --unsafe-perm
RUN npm install -g @nestjs/cli --unsafe-perm

COPY . /app/

RUN rm -rf dist node_modules

COPY .env.prod /app/.env

RUN npm ci --omit=dev

RUN npm run build

EXPOSE 80

CMD ["dumb-init", "node", "dist/src/main.js"]
