/* Tiny dependency-free syntax highlighters for marketing/docs code samples. */

export function highlight(code: string, language: string): React.ReactNode[] {
  return language === 'json' ? highlightJson(code) : highlightSyntax(code, language)
}

export function highlightSyntax(code: string, language: string): React.ReactNode[] {
  const lines = code.split('\n')
  return lines.map((line, i) => (
    <span key={i} className="block">
      {tokenizeLine(line, language)}
    </span>
  ))
}

function tokenizeLine(line: string, language: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = []
  let remaining = line
  let key = 0

  while (remaining.length > 0) {
    // Comments
    const commentPattern =
      language === 'python'
        ? /^(#.*)$/
        : language === 'bash'
          ? /^(#.*)$/
          : /^(\/\/.*)$/
    const commentMatch = remaining.match(commentPattern)
    if (commentMatch) {
      tokens.push(
        <span key={key++} className="text-[#6A9955]">
          {commentMatch[1]}
        </span>
      )
      remaining = remaining.slice(commentMatch[1].length)
      continue
    }

    // Strings (double and single quoted)
    const stringMatch = remaining.match(/^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/)
    if (stringMatch) {
      tokens.push(
        <span key={key++} className="text-[#CE9178]">
          {stringMatch[1]}
        </span>
      )
      remaining = remaining.slice(stringMatch[1].length)
      continue
    }

    // Numbers
    const numMatch = remaining.match(/^(\b\d+\.?\d*\b)/)
    if (numMatch) {
      tokens.push(
        <span key={key++} className="text-[#B5CEA8]">
          {numMatch[1]}
        </span>
      )
      remaining = remaining.slice(numMatch[1].length)
      continue
    }

    // Keywords by language
    const keywords = getKeywords(language)
    const kwMatch = remaining.match(new RegExp(`^\\b(${keywords.join('|')})\\b`))
    if (kwMatch) {
      tokens.push(
        <span key={key++} className="text-[#569CD6]">
          {kwMatch[1]}
        </span>
      )
      remaining = remaining.slice(kwMatch[1].length)
      continue
    }

    // Built-ins / functions
    const fnMatch = remaining.match(/^(\w+)(?=\()/)
    if (fnMatch) {
      tokens.push(
        <span key={key++} className="text-[#DCDCAA]">
          {fnMatch[1]}
        </span>
      )
      remaining = remaining.slice(fnMatch[1].length)
      continue
    }

    // Flags (--flag or -f)
    const flagMatch = remaining.match(/^(-{1,2}[\w-]+)/)
    if (flagMatch && (language === 'bash' || language === 'shell')) {
      tokens.push(
        <span key={key++} className="text-[#9CDCFE]">
          {flagMatch[1]}
        </span>
      )
      remaining = remaining.slice(flagMatch[1].length)
      continue
    }

    // Variables ($VAR or ${VAR})
    const varMatch = remaining.match(/^(\$\{?\w+\}?)/)
    if (varMatch) {
      tokens.push(
        <span key={key++} className="text-[#9CDCFE]">
          {varMatch[1]}
        </span>
      )
      remaining = remaining.slice(varMatch[1].length)
      continue
    }

    // Default: plain text, consume one char
    tokens.push(
      <span key={key++} className="text-[#D4D4D4]">
        {remaining[0]}
      </span>
    )
    remaining = remaining.slice(1)
  }

  return tokens
}

function getKeywords(language: string): string[] {
  switch (language) {
    case 'python':
      return ['import', 'from', 'def', 'class', 'return', 'if', 'else', 'True', 'False', 'None', 'async', 'await', 'with', 'as', 'for', 'in', 'not', 'and', 'or']
    case 'javascript':
    case 'typescript':
      return ['import', 'export', 'from', 'const', 'let', 'var', 'function', 'return', 'if', 'else', 'new', 'async', 'await', 'true', 'false', 'null', 'undefined']
    case 'go':
      return ['package', 'import', 'func', 'main', 'var', 'const', 'return', 'if', 'else', 'for', 'range', 'type', 'struct', 'true', 'false', 'nil']
    case 'bash':
    case 'shell':
      return ['curl', 'echo', 'export', 'if', 'then', 'fi', 'for', 'do', 'done']
    default:
      return []
  }
}

export function highlightJson(json: string): React.ReactNode[] {
  const lines = json.split('\n')
  return lines.map((line, i) => {
    const tokens: React.ReactNode[] = []
    let remaining = line
    let key = 0

    while (remaining.length > 0) {
      // Keys
      const keyMatch = remaining.match(/^("[\w_]+")\s*:/)
      if (keyMatch) {
        tokens.push(
          <span key={key++} className="text-[#9CDCFE]">
            {keyMatch[1]}
          </span>
        )
        remaining = remaining.slice(keyMatch[1].length)
        continue
      }

      // String values
      const strMatch = remaining.match(/^("(?:[^"\\]|\\.)*")/)
      if (strMatch) {
        tokens.push(
          <span key={key++} className="text-[#CE9178]">
            {strMatch[1]}
          </span>
        )
        remaining = remaining.slice(strMatch[1].length)
        continue
      }

      // Numbers
      const numMatch = remaining.match(/^(-?\d+\.?\d*)/)
      if (numMatch) {
        tokens.push(
          <span key={key++} className="text-[#B5CEA8]">
            {numMatch[1]}
          </span>
        )
        remaining = remaining.slice(numMatch[1].length)
        continue
      }

      // Booleans / null
      const boolMatch = remaining.match(/^(true|false|null)/)
      if (boolMatch) {
        tokens.push(
          <span key={key++} className="text-[#569CD6]">
            {boolMatch[1]}
          </span>
        )
        remaining = remaining.slice(boolMatch[1].length)
        continue
      }

      // Default char
      tokens.push(
        <span key={key++} className="text-[#D4D4D4]">
          {remaining[0]}
        </span>
      )
      remaining = remaining.slice(1)
    }

    return (
      <span key={i} className="block">
        {tokens}
      </span>
    )
  })
}
