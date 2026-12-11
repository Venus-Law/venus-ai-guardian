import { strictEqual } from 'node:assert'
import { test } from 'node:test'
import { template } from './inquiry-notification'

test('new inquiry notifications go to Micah’s selected address', () => {
  strictEqual(template.to, 'micah@venusaipros.com')
})