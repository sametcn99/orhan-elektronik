import { expect, test } from 'bun:test'
import { getServiceDetails } from '../src/app/hizmetler/[slug]/serviceDetails'
import { services } from '../src/data/services'

test('each service includes a single nationwide FAQ as well as the local one', () => {
  for (const service of services) {
    const { faqs } = getServiceDetails(service)
    const nationwide = faqs.filter(({ question }) =>
      question.includes('Ankara dışındayım'),
    )
    expect(nationwide).toHaveLength(1)
    expect(nationwide[0].answer).toContain('Türkiye')
    expect(faqs.some(({ question }) => question.includes('ilçelerinde'))).toBe(
      true,
    )
  }
})
