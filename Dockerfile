# ==========================================================
# ETAPA 1: Builder (Compilación de React con Vite y pnpm)
# ==========================================================

#Necesito un alpine
FROM node:24-alpine AS builder

#Instalar npm dentro de este node
RUN npm i -g pnpm@12.6.0

#Creo la carpeta de trabajo
WORKDIR /app

#Agrego los archivos de compilación
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
#Ejecuto y agrego la compilación
RUN pnpm install --frozen-lockfile

#Copio el resto de archivos excluyendo los que están en el docker ignore 
COPY . .

# Argumento de construcción: Inyección de la URL del API Backend
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Transpilar y empaquetar el frontend a HTML/CSS/JS minificado (/app/dist) - Generar archivo js y va a quedar guardado en app/dist
RUN pnpm build

# ==========================================================
# ETAPA 2: Servidor Web de Archivos Estáticos (Nginx) - Stage
# ==========================================================
#En lugar de usar node, vamos a unsar un servidor web de tipo nginx 
FROM nginx:alpine

# Sustituir la configuración por defecto de Nginx por nuestra configuración para SPAs
COPY nginx.conf /etc/nginx/conf.d/default.conf
#Dirección donde busca la configuración del servidor por defecto cámbiela por el archivo que yo configuré aquí 

# Copiar el paquete compilado desde la etapa de construcción
COPY --from=builder /app/dist /usr/share/nginx/html

#Puerto 80
EXPOSE 80 

#Comando a ejecutar
CMD ["nginx", "-g", "daemon off;"]