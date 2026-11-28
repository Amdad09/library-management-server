import { app } from './app.js';
import { env } from './config/env.js';
import { closeDatabase, connectDatabase } from './database/connection.js';

async function startServer(): Promise<void> {
    try {
        await connectDatabase();

        const server = app.listen(env.PORT, () => {
            console.info(`Server running on port ${env.PORT}`);
        });

        const shutdown = (signal: string): void => {
            console.info(`${signal} received. Shutting down...`);

            server.close(async (error) => {
                try {
                    await closeDatabase();

                    if (error) {
                        throw error;
                    }

                    console.info('Server shut down successfully');
                    process.exit(0);
                } catch (shutdownError) {
                    console.error('Server shutdown failed:', shutdownError);
                    process.exit(1);
                }
            });
        };

        process.once('SIGINT', () => shutdown('SIGINT'));
        process.once('SIGTERM', () => shutdown('SIGTERM'));
    } catch (error) {
        console.error('Failed to start server:', error);

        await closeDatabase();

        process.exit(1);
    }
}

void startServer();
