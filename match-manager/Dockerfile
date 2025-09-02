FROM node:18-alpine

WORKDIR /app

# Copy dependency files and install
COPY package*.json ./
RUN npm install 

# Copy app source
COPY . .

# Expose and run
EXPOSE 3000
CMD ["npm", "start"]
