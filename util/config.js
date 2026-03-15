const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '..', '.env') })

const config = {
  DATABASE_URL: process.env.BLOG_APP_DATABASE_URL || process.env.DATABASE_URL,
  PORT: Number(process.env.PORT) || 3000,
  SECRET: process.env.SECRET || process.env.JWT_SECRET,
  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
}

module.exports = config

// todo poista supabase ja full local siirto