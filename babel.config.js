module.exports = function (api) {
  const useTestAds = process.env.USE_TEST_ADS === 'true';
  api.cache.using(() => (useTestAds ? 'test-ads' : 'prod-ads'));

  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      function inlineUseTestAdsPlugin({ types: t }) {
        return {
          visitor: {
            Identifier(path) {
              if (
                path.node.name === '__USE_TEST_ADS__' &&
                !path.isBindingIdentifier() &&
                !(
                  path.parentPath.isMemberExpression() &&
                  path.parent.property === path.node &&
                  !path.parent.computed
                ) &&
                !(
                  path.parentPath.isObjectProperty() &&
                  path.parent.key === path.node &&
                  !path.parent.computed
                )
              ) {
                path.replaceWith(t.booleanLiteral(useTestAds));
              }
            },
          },
        };
      },
    ],
  };
};
