import dotenv from 'dotenv';

dotenv.config();

export interface EnvironmentConfig {
  envName: string;
  uiBaseUrl: string;
  apiBaseUrl: string;
  apiTimeout: number;
  adminUser: {
    username: string;
    email: string;
    password: string;
  };
}

const environments: Record<string, EnvironmentConfig> = {
  dev: {
    envName: 'DEV',
    uiBaseUrl: process.env.DEV_UI_URL || 'https://jsonplaceholder.typicode.com',
    apiBaseUrl: process.env.DEV_API_URL || 'https://jsonplaceholder.typicode.com',
    apiTimeout: 10000,
    adminUser: {
      username: process.env.DEV_ADMIN_USER || 'Bret',
      email: process.env.DEV_ADMIN_EMAIL || 'Sincere@april.biz',
      password: process.env.DEV_ADMIN_PASSWORD || 'Secret123!',
    },
  },
  qa: {
    envName: 'QA',
    uiBaseUrl: process.env.QA_UI_URL || 'https://jsonplaceholder.typicode.com',
    apiBaseUrl: process.env.QA_API_URL || 'https://jsonplaceholder.typicode.com',
    apiTimeout: 15000,
    adminUser: {
      username: process.env.QA_ADMIN_USER || 'Bret',
      email: process.env.QA_ADMIN_EMAIL || 'Sincere@april.biz',
      password: process.env.QA_ADMIN_PASSWORD || 'Secret123!',
    },
  },
  staging: {
    envName: 'STAGING',
    uiBaseUrl: process.env.STAGING_UI_URL || 'https://jsonplaceholder.typicode.com',
    apiBaseUrl: process.env.STAGING_API_URL || 'https://jsonplaceholder.typicode.com',
    apiTimeout: 20000,
    adminUser: {
      username: process.env.STAGING_ADMIN_USER || 'Bret',
      email: process.env.STAGING_ADMIN_EMAIL || 'Sincere@april.biz',
      password: process.env.STAGING_ADMIN_PASSWORD || 'Secret123!',
    },
  },
};

const currentEnv = (process.env.ENV || 'qa').toLowerCase();

export const ENV: EnvironmentConfig = environments[currentEnv] || environments['qa'];
