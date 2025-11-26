FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY script ./script

EXPOSE 3000

CMD ["npm", "start"]