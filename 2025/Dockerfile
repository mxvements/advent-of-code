# Node 20 image
FROM node:20

WORKDIR /app

# Copy package.json and install devDependencies (ts-node, typescript)
COPY package*.json ./
RUN npm install --include=dev

# Copy the rest of the repo
COPY . .

# Default command: run day 01
CMD ["npm", "run", "d01"]