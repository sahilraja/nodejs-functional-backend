export interface AppConfig {
  port: number;
  appName: string;
  nodeEnv: string;
}

export const createConfig = (): AppConfig => ({
  port: parseInt(process.env.PORT ?? '4020', 10),
  appName: process.env.APP_NAME ?? 'hello-world-functional',
  nodeEnv: process.env.NODE_ENV ?? 'development',
});
