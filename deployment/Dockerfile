FROM node:18
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 5000 6001 6002
CMD ["node", "controller-tier/server.js"]
