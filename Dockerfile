# Use Node.js as the build stage
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and yarn.lock first (better for caching)
COPY package.json  ./

# Install dependencies
RUN npm install --force
# Copy everything else
COPY . .

# Build the Next.js app
RUN npm run build

# Use a lightweight Node.js runtime for production
FROM node:20-alpine

WORKDIR /app

# Copy the built app from the previous stage
COPY --from=builder /app ./

EXPOSE 3001

CMD ["yarn", "start"]