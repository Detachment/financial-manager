import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.financialmanager.app',
  appName: '家庭资产管理',
  webDir: 'out',
  server: {
    android: {
      allowMixedContent: true,
    },
    ios: {
      allowMixedContent: true,
    },
    // 开发时使用本地服务器（需要将 0.0.0.0 改为你的本机 IP）
    // url: 'http://192.168.1.xxx:3000',
    // cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: '#f7f8fa',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      iosSpinnerStyle: 'small',
      spinnerColor: '#007aff',
    },
    StatusBar: {
      style: 'default',
      backgroundColor: '#f7f8fa',
    },
  },
};

export default config;
