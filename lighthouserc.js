module.exports = {
  ci: {
    assert: {
      aggregationMethod: 'pessimistic',
      assertions: {
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:performance': ['error', { minScore: 0.8 }],
        'categories:seo': ['error', { minScore: 0.8 }]
      }
    },
    collect: {
      isSinglePageApplication: true,
      numberOfRuns: 3,
      staticDistDir: './packages/frontend/build',
      url: ['http://localhost/login']
    },
    upload: {
      outputDir: './.lighthouseci',
      target: 'filesystem'
    }
  }
};
