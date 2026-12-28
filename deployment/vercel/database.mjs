// The Neon integration owns DATABASE_URL until the v2 cutover is complete.
if (process.env.PAGESCMS_DATABASE_URL) {
  process.env.DATABASE_URL = process.env.PAGESCMS_DATABASE_URL
}
