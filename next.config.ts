import path from 'node:path';

import svgConfig from './svg.config';

import type { NextConfig } from 'next';
import type { JSONValue } from 'next/dist/server/config-shared';

const src = [path.join(__dirname, 'src')];

const nextConfig: NextConfig = {
  // React Strict Modeで潜在的なバグを検出しやすく
  reactStrictMode: true,

  // 出力形式を静的ファイルエクスポートに指定
  output: 'export',

  // URLの末尾にスラッシュを付与
  trailingSlash: true,

  images: {
    // 画像の静的最適化を無効
    unoptimized: true
  },

  compiler: {
    // プロダクション環境ではコンソール出力を削除
    removeConsole:
      process.env.NODE_ENV === 'production'
        ? {
            exclude: ['error', 'warn']
          }
        : false
  },

  // Sassの設定
  sassOptions: {
    loadPaths: src,
    includePaths: src,
    additionalData: `@use 'styles/import' as *;`,
    implementation: 'sass-embedded'
  },

  // TurboPackの設定
  turbopack: {
    root: __dirname,
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              svgoConfig: svgConfig as JSONValue
            }
          }
        ],
        as: '*.js'
      }
    }
  },

  // 実験的機能の設定
  experimental: {
    // Turbopack のファイルシステムキャッシュ
    turbopackFileSystemCacheForDev: true
  },

  // 開発中のインジケーターを無効化
  devIndicators: false

  // allowedDevOrigins: ['192.168.1.250']
};

export default nextConfig;
