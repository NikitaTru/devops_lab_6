const test = require('node:test');
const assert = require('node:assert');
const { sum } = require('./index');

test('sum of 2 and 3 should equal 5', () => {
    assert.strictEqual(sum(2, 3), 5);
});