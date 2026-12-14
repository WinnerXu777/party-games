# Room server (and static site) for hosts that run a long-lived process: Fly.io, Render, Railway, any Docker host.
FROM node:22-alpine
WORKDIR /app
COPY . .
ENV PORT=8080
EXPOSE 8080
USER node
CMD ["node", "server/server.js"]
