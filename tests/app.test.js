const citationAleatoire = require('../src/app');

test('la fonction retourne une citation', () => {
  const result = citationAleatoire();
  expect(typeof result).toBe('string');
  expect(result.length).toBeGreaterThan(0);
});
