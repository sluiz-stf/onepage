module.exports = {
  roots: ['<rootDir>/apps/api'],
  transform: {
    '^.+[.]ts$': ['ts-jest', { tsconfig: 'apps/api/tsconfig.json' }],
  },
};
