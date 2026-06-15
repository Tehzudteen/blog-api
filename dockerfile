# ==============================================================================
# STAGE 1: Development & Hot-Reload Baseline
# ==============================================================================
FROM node:20-alpine AS development

# Set up the operational workspace directory inside the container
WORKDIR /usr/src/app

# Copy dependency files first to utilize Docker build layer caching
COPY package*.json ./

# Install application dependencies inside the container
RUN npm install

# Bind full development source code structure 
COPY . .

# Generate the initial production distribution package assets
RUN npm run build

# ==============================================================================
# STAGE 2: Lightweight Production Execution Target
# ==============================================================================
FROM node:20-alpine AS production

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

WORKDIR /usr/src/app

COPY package*.json ./

# Install only absolute production packages (skips devDependencies)
RUN npm ci --only=production

# Grab the clean JavaScript distribution folder from Stage 1
COPY --from=development /usr/src/app/dist ./dist

# Open up network ingress interface for the web host
EXPOSE 3000

# Fire up the built production JavaScript app
CMD ["node", "dist/main"]