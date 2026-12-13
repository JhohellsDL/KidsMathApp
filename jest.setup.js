/* eslint-env jest */
jest.mock('@react-navigation/native', () => {
  return {
    __esModule: true,
    NavigationContainer: ({ children }: { children: React.ReactNode }) => children,
    useNavigation: () => ({
      navigate: jest.fn(),
      reset: jest.fn(),
      replace: jest.fn(),
    }),
  };
});

jest.mock('@react-navigation/native-stack', () => {
  return {
    __esModule: true,
    createNativeStackNavigator: () => ({
      Navigator: ({ children }: { children: React.ReactNode }) => children,
      Screen: () => null,
    }),
  };
});

const mockAsyncStorageStore = new Map();

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    setItem: jest.fn(async (key, value) => {
      mockAsyncStorageStore.set(key, String(value));
    }),
    getItem: jest.fn(async key => {
      return mockAsyncStorageStore.get(key) ?? null;
    }),
    removeItem: jest.fn(async key => {
      mockAsyncStorageStore.delete(key);
    }),
    clear: jest.fn(async () => {
      mockAsyncStorageStore.clear();
    }),
    getAllKeys: jest.fn(async () => {
      return Array.from(mockAsyncStorageStore.keys());
    }),
  },
}));

jest.mock('lucide-react-native', () => {
  return new Proxy(
    {},
    {
      get: (_target, prop) => {
        if (prop === '__esModule') return true;
        return () => null;
      },
    },
  );
});

jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockSvg = ({ children, ...props }) =>
    React.createElement(View, props, children);
  return {
    __esModule: true,
    default: MockSvg,
    Svg: MockSvg,
    Defs: MockSvg,
    LinearGradient: MockSvg,
    Stop: () => null,
    Rect: () => null,
  };
});

jest.mock('react-native-share', () => ({
  __esModule: true,
  default: {
    open: jest.fn().mockResolvedValue({ success: true }),
  },
}));



