import { describe, it, expect } from 'vitest'
import { checkHtmlCompleteness } from '../app/lib/htmlCompleteness'

const ok = '<!DOCTYPE html><html><head><style>a{}</style></head><body><script>1</script></body></html>'

describe('checkHtmlCompleteness', () => {
  it('accepts a complete page that stopped normally', () => {
    expect(checkHtmlCompleteness({ html: ok, finishReason: 'stop' })).toEqual({ complete: true, failures: [] })
  })
  it('rejects output that hit the token limit even if the text looks closed', () => {
    const r = checkHtmlCompleteness({ html: ok, finishReason: 'length' })
    expect(r.complete).toBe(false)
    expect(r.failures[0]).toMatch(/token limit/)
  })
  it('rejects a page cut off before the closing tag and the script that reveals content', () => {
    const cut = '<!DOCTYPE html><html><head><style>.js .reveal{opacity:0}</style></head><body><section class="reveal">Hi</section><!-- 5.'
    const r = checkHtmlCompleteness({ html: cut, finishReason: 'stop' })
    expect(r.complete).toBe(false)
    expect(r.failures).toContain('does not end with </html>')
  })
  it('rejects a runaway repetition loop', () => {
    const loop = '<!DOCTYPE html><html><body>' + '01.'.repeat(500)
    const r = checkHtmlCompleteness({ html: loop, finishReason: 'stop' })
    expect(r.failures).toContain('ends in a repeating loop')
  })
  it('rejects unbalanced script tags', () => {
    const r = checkHtmlCompleteness({ html: '<!DOCTYPE html><html><body><script>x</body></html>', finishReason: 'stop' })
    expect(r.failures).toContain('unbalanced <script> tags')
  })
})
