# ProTech OS - Next.js Dashboard
FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./

RUN npm install --frozen-lockfile

# Copy source code
COPY . .

# Create public directory for static assets
RUN mkdir -p public

# Expose port 3000
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
