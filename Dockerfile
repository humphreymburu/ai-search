FROM node:12.16.2-alpine3.11

WORKDIR /usr/src/app
COPY . ./
RUN npm install
RUN npm run build

CMD [ "npm", "start" ]
