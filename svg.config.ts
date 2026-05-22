const svgConfig = {
  plugins: [
    {
      // viewBox属性を削除しない
      name: 'preset-default',
      params: {
        overrides: {
          removeViewBox: false
        }
      }
    },
    {
      // IDの衝突を防ぐために接頭辞を追加
      name: 'prefixIds',
      params: {
        delim: '_'
      }
    },
    {
      // 未使用IDを削除し、短くする
      name: 'cleanupIds',
      params: {
        remove: true,
        minify: false,
        preserve: [],
        preservePrefixes: [],
        force: false
      }
    },
    {
      // <svg> タグに属性を追加
      name: 'addAttributesToSVGElement',
      params: {
        attributes: [
          {
            'aria-hidden': 'true'
          }
        ]
      }
    },
    {
      // <style> タグ内のスタイルをインライン化
      name: 'inlineStyles',
      params: {
        onlyMatchedOnce: true,
        removeMatchedSelectors: true
      }
    },
    'convertPathData',
    'convertTransform',
    'removeEmptyAttrs',
    'removeEmptyText',
    'removeEmptyContainers',
    'removeDimensions',
    'removeXMLProcInst'
  ]
};

export default svgConfig;
