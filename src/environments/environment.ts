export const environment = {
  production: false,

  apiBaseUrl: 'https://192.168.0.29:8766',
  enableMockAuth: true,

  apiKeyHeader: 'X-API-KEY',
  apiKeyValue: '',

  auth: {
    signin: '/auth/signin',
    generateOtp: '/auth/generateOtp',
    verifyOtp: '/auth/verifyOtp',

    signinApiKeyHeader: 'X-API-KEY',
    signinApiKeyValue: '',

    tokenStorageKey: 'stanbic_access_token',
    tokenHeader: 'Authorization',
    tokenPrefix: 'Bearer'
  },

  loan: {
    calculateEmi: '/loan/calculateEmi'
  }
};
