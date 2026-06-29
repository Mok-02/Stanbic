export const environment = {
  production: false,

  apiBaseUrl:
    'https://192.168.0.29:8766',

  apiKeyHeader: 'X-API-KEY',
  apiKeyValue: '',

  auth: {

    signin:
      '/auth/signin',

    generateOtp:
      '/auth/generateOtp',

    verifyOtp:
      '/auth/verifyOtp'

  },
  loan: {

  calculateEmi:
    '/loan/calculateEmi'

}


};
