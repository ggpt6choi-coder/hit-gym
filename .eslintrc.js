module.exports = {
  env: {
    browser: true,
    serviceworker: true, // 서비스 워커 환경을 활성화
  },
  rules: {
    // 'no-restricted-globals': [
    //   'error',
    //   {
    //     name: 'self',
    //     message: 'Use globalThis instead of self.',
    //     except: ['self'], // self를 예외 처리
    //   },
    // ],
  },
};
