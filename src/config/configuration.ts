export default () => ({
  port: parseInt(process.env.PORT ?? '3001', 10) || 3001,
  frontendUrl: process.env.FRONTEND_URL,
  apiKey: process.env.API_KEY,
  database: {
    url: process.env.DATABASE_URL,
  },
  mail: {
    host: process.env.MAIL_HOST,
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});