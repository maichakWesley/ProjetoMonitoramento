FROM node:20

WORKDIR /front
EXPOSE 3000
COPY package.json package-lock.json ./

COPY . .
 
RUN npm install

ENTRYPOINT npm start 