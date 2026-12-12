FROM node:22-alpine
ENV NODE_ENV=production \
    DB_PATH=/data/siem.db
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
# /data holds the SQLite file. The compose volume is mounted here so data survives container restarts.
RUN mkdir -p /data && chown node:node /data
USER node
EXPOSE 5000
CMD ["npm", "start"]
