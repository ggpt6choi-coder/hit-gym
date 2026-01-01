const WorkboxPlugin = require('workbox-webpack-plugin');

module.exports = function override(config) {
  config.plugins = [
    ...config.plugins,
    new WorkboxPlugin.GenerateSW({
      swDest: '/src/service-worker.js', // 서비스 워커 파일 경로
      clientsClaim: true,
      skipWaiting: true,
    }),
  ];

  return config;
};
