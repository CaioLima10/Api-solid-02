import 'dotenv/config'
import z from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['dev', 'test', 'production']).default('dev'),
  PORT: z.coerce.number().default(3333),
  HOST: z.coerce.string().default('0.0.0.0'),
})

const _env = envSchema.safeParse(process.env)

if (_env.success === false) {
  console.log('❌Enviroment Invalid', _env.error.format())

  process.exit(1)
}

export const env = _env.data
