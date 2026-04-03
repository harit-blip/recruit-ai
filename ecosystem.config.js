module.exports = {
  apps: [
    {
      name: "jobreach-ai",
      script: "node_modules/.bin/next",
      args: "start -p 3000",
      cwd: "/home/YOUR_USERNAME/htdocs/YOUR_DOMAIN",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
}
