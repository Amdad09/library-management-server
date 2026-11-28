import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
    NODE_ENV: z
        .enum(['development', 'production', 'test'])
        .default('development'),

    PORT: z.coerce.number().int().min(1).max(65535).default(5000),

    CLIENT_URL: z.string().url(),

    MONGODB_URI: z.string().min(1),

    MONGODB_DB_NAME: z.string().min(1),

    BETTER_AUTH_SECRET: z.string().min(32),

    BETTER_AUTH_URL: z.string().url(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error('Invalid environment configuration:');
    for (const issue of parsedEnv.error.issues) {
        console.error(`- ${issue.path.join('.')}: ${issue.message}`);
    }
    process.exit(1);
}

export const env = parsedEnv.data;
