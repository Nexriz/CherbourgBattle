FROM node:18

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 3001

# Permet d'accéder au port USB de l'hôte
CMD ["node", "server.js"]
