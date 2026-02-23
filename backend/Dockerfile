FROM node:20-alpine
RUN apk add --no-cache python3 make g++ build-base postgresql-client
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4000
CMD ["npm", "start"]
