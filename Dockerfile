FROM node:14-alpine

WORKDIR /usr/src/app
COPY . ./
RUN npm install

RUN apk add bash
# The builld is handed down as an artifact on gitlab
RUN npm run build

CMD [ "npm", "start" ]
