# Use the official Node.js image as the base image
FROM node:22

# Set the working directory
WORKDIR /usr/src/app

# Install pnpm globally
RUN npm install -g pnpm@latest-10

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies including development dependencies
RUN pnpm install

# Copy application source code
COPY . .

# Expose the port the app runs on
EXPOSE 3000

# Start the application in development mode
CMD ["pnpm", "run", "start:api"]
