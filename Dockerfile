# Etapa 1: Build de la aplicación
FROM registry.xetid.cu/proxy.docker.io/library/node:24-alpine3.21 AS builder

LABEL author="Yadrian Aguila Ferran <yferran@xetid.cu>"

# Definimos los argumentos de proxy si son necesarios    
ARG http_proxy
ARG https_proxy
ARG no_proxy
ARG API_GATEWAY_INGRESS

# Definimos variables de entorno
ENV http_proxy=$http_proxy \
    https_proxy=$https_proxy \
    no_proxy=$no_proxy \
    VITE_API_GATEWAY_INGRESS=$API_GATEWAY_INGRESS

# Crear y entrar al directorio de trabajo
WORKDIR /opt/app

# Copiamos solo package.json y package-lock.json primero para cache de npm install
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código
COPY . .

# Compilar la aplicación
RUN npm run build

# Etapa 2: Servir con Nginx
FROM registry.xetid.cu/proxy.docker.io/library/nginx:alpine
# Puerto por defecto
EXPOSE 80 443

# Elimina el contenido por defecto de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiamos la build de Vite al directorio de Nginx
COPY --from=builder /opt/app/default.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /opt/app/dist /usr/share/nginx/html