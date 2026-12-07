import katex from 'katex';
import { Fragment, type ReactNode } from 'react';

export function Tex({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    strict: false,
    output: 'html',
  });

  if (display) {
    return <div className="formula" dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return (
    <span
      className="tex-inline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function Inline({ text }: { text: string }) {
  return <>{renderInline(text, 'inline')}</>;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const pattern = /(\$[^$\n]+\$|\*\*[^*\n]+\*\*|`[^`\n]+`)/g;
  const parts = text.split(pattern).filter((part) => part !== '');
  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (part.length > 2 && part.startsWith('$') && part.endsWith('$')) {
      return <Tex key={key} tex={part.slice(1, -1)} />;
    }
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{renderInline(part.slice(2, -2), key)}</strong>;
    }
    if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

const SPECIAL_START = /^(\$\$|### |- |> )/;

/** Leichtgewichtiger Text-Renderer: Absätze, Listen, Zwischentitel,
 *  Merksätze (Zeilen mit “> ”), Formelblöcke ($$ … $$) und Inline-Mathematik. */
export function Prose({ text }: { text: string }) {
  const lines = text.trim().split('\n');
  const blocks: ReactNode[] = [];
  let index = 0;
  let key = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index += 1;
      continue;
    }

    if (line.trim().startsWith('$$')) {
      let tex = line.trim().slice(2);
      if (tex.endsWith('$$')) {
        tex = tex.slice(0, -2);
      } else {
        const buffer = [tex];
        let cursor = index + 1;
        while (cursor < lines.length && !lines[cursor].includes('$$')) {
          buffer.push(lines[cursor]);
          cursor += 1;
        }
        if (cursor < lines.length) {
          buffer.push(lines[cursor].replace(/\$\$/g, ''));
        }
        tex = buffer.join(' ');
        index = cursor;
      }
      blocks.push(<Tex key={key} tex={tex.trim()} display />);
      key += 1;
      index += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push(<h3 key={key}>{renderInline(line.slice(4), `h-${key}`)}</h3>);
      key += 1;
      index += 1;
      continue;
    }

    if (line.startsWith('- ')) {
      const items: ReactNode[] = [];
      while (index < lines.length && lines[index].startsWith('- ')) {
        items.push(
          <li key={`${key}-${index}`}>
            {renderInline(lines[index].slice(2), `li-${index}`)}
          </li>,
        );
        index += 1;
      }
      blocks.push(<ul key={key}>{items}</ul>);
      key += 1;
      continue;
    }

    if (line.startsWith('> ')) {
      const buffer: string[] = [];
      while (
        index < lines.length &&
        (lines[index].startsWith('> ') || lines[index].trim() === '>')
      ) {
        buffer.push(lines[index].replace(/^>\s?/, ''));
        index += 1;
      }
      const warn = buffer[0]?.startsWith('[!] ');
      let content = warn
        ? buffer[0].slice(4) + ' ' + buffer.slice(1).join(' ')
        : buffer.join(' ');
      let label = warn ? 'Stolperfalle' : 'Hinweis';
      if (content.startsWith('**Merke.**')) {
        content = content.slice('**Merke.**'.length).trim();
        label = 'Merke';
      }
      blocks.push(
        <div className={`callout${warn ? ' callout--warn' : ''}`} key={key}>
          <strong className="callout__label">{label}</strong>
          <p>{renderInline(content, `callout-${key}`)}</p>
        </div>,
      );
      key += 1;
      continue;
    }

    const paragraph: string[] = [line];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !SPECIAL_START.test(lines[index])
    ) {
      paragraph.push(lines[index]);
      index += 1;
    }
    blocks.push(<p key={key}>{renderInline(paragraph.join(' '), `p-${key}`)}</p>);
    key += 1;
  }

  return <div className="prose">{blocks}</div>;
}
