FROM cypress/browsers:node-20.18.0-chrome-130.0.6723.69-1-ff-131.0.3-edge-130.0.2849.52-1

WORKDIR /app

COPY package.json ./
RUN npm install

COPY . .

ENTRYPOINT ["npx", "cypress", "run"]
CMD ["--browser", "chrome"]
