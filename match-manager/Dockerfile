FROM node:20-alpine

WORKDIR /app

# Copy dependency files and install
COPY package*.json ./
RUN npm install --omit=dev

# Copy app source
COPY . .

# Expose and run
EXPOSE 3000
CMD ["npm", "start"]
