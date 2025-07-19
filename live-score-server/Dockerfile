# Use official Node.js runtime (lightweight)
FROM node:18-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install 

# Copy the rest of the app
COPY . .

# Expose port (used in Kubernetes service)
EXPOSE 3000

# Start the SSE + Kafka consumer server
CMD ["node", "index.js"]
