const WorkboxPlugin = require('workbox-webpack-plugin');

module.exports = {
  output: {
    // Add this line
    module: true,
    // Other output configurations...
  },
  experiments: {
    topLevelAwait: true, // ES 모듈에서 await을 사용할 수 있게 허용
    outputModule: true, // Enable the experiment feature
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'], // 파일 확장자 설정
  },
  plugins: [
    // Workbox의 InjectManifest 플러그인 추가
    new WorkboxPlugin.InjectManifest({
      swSrc: './src/service-worker.js', // 서비스 워커 파일 경로
      swDest: 'service-worker.js', // 빌드 후 서비스 워커 파일의 위치
    }),
  ],
  // plugins: [
  //   new WorkboxPlugin.GenerateSW({
  //     swDest: '/src/service-worker.js',
  //     clientsClaim: true,
  //     skipWaiting: true,
  //   }),
  // ],
};
