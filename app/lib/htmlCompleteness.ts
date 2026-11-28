export type CompletenessInput = {
  html: string
  finishReason?: string | null
}

export type CompletenessResult = {
  complete: boolean
  failures: string[]
}

const LENGTH_REASONS = new Set(['length', 'max_tokens', 'max_output_tokens', 'MAX_TOKENS'])

function hasRunawayRepetition(html: string): boolean {
  const tail = html.slice(-4000)
  const m = tail.match(/([\s\S]{2,12}?)\1{39,}/)
  return Boolean(m)
}

function count(html: string, re: RegExp): number {
  return (html.match(re) || []).length
}

export function checkHtmlCompleteness({ html, finishReason }: CompletenessInput): CompletenessResult {
  const failures: string[] = []
  const trimmed = html.trim()

  if (finishReason && LENGTH_REASONS.has(finishReason)) failures.push(`finish_reason=${finishReason}: stopped at the token limit`)
  else if (finishReason && finishReason !== 'stop' && finishReason !== 'end_turn' && finishReason !== 'STOP') failures.push(`finish_reason=${finishReason}`)

  if (!/^<!doctype html/i.test(trimmed)) failures.push('does not start with <!DOCTYPE html>')
  if (!/<\/html>\s*$/i.test(trimmed)) failures.push('does not end with </html>')
  if (!/<\/body>/i.test(trimmed)) failures.push('missing </body>')
  if (count(trimmed, /<script\b/gi) !== count(trimmed, /<\/script>/gi)) failures.push('unbalanced <script> tags')
  if (count(trimmed, /<style\b/gi) !== count(trimmed, /<\/style>/gi)) failures.push('unbalanced <style> tags')
  if (hasRunawayRepetition(trimmed)) failures.push('ends in a repeating loop')

  return { complete: failures.length === 0, failures }
}
