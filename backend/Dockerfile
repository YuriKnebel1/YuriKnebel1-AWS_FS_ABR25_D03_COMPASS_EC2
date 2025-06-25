FROM node:18-alpine

WORKDIR /backend

COPY . .

RUN rm -rf node_modules
RUN npm install

RUN npx prisma generate

EXPOSE 3000
CMD ["npm", "run", "dev"]