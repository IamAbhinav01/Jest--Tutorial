const mathoprs = require('../calculator');

describe('Calculator Tests', () => {
  test('adding 1 + 2 should return 3', () => {
    expect(mathoprs.sum(1, 2)).toBe(3);
  });

  test('subtract testing ', () => {
    var result = mathoprs.div(16, 2);
    expect(result).not.toBe(6);
  });
});
