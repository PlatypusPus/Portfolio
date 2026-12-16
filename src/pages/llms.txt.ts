import type { APIRoute } from 'astro';
import {
  IDENTITY, CONTACT, STACK, EDUCATION, TALKS, ACHIEVEMENTS, POSITIONS, type TimelineEntry,
} from '../data/profile';
import { PROJECTS } from '../data/projects';

export const prerender = true;

// The whole site as one markdown file, at the path LLM crawlers look for
// (llmstxt.org). Built from the same data as the pages, so it can't drift.

const entries = (list: TimelineEntry[]) =>
  list
    .map((e) => `- **${e.title}** (${e.place}, ${e.period})${e.detail ? `: ${e.detail}` : ''}`)
    .join('\n');

export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;

  const md = `# ${IDENTITY.name}

> ${IDENTITY.role}. ${IDENTITY.bio}

Status: ${IDENTITY.status}

## Pages

- [Home](${url('/')}): intro, featured projects, highlights
- [Projects](${url('/projects')}): everything I've built
- [About](${url('/about')}): education, talks, roles and awards
- [Contact](${url('/contact')}): contact form
- [Resume (PDF)](${url(CONTACT.resume)})

## Projects

${PROJECTS.map((p) =>
  [
    `### ${p.name} (${p.year})`,
    '',
    p.desc,
    '',
    `Stack: ${p.tags.join(', ')}`,
    p.repo && `Code: ${p.repo}`,
    p.live && `Live: ${p.live}`,
  ].filter((l) => l !== null && l !== undefined).join('\n'),
).join('\n\n')}

## Achievements

${entries(ACHIEVEMENTS)}

## Talks and workshops

${entries(TALKS)}

## Positions

${entries(POSITIONS)}

## Education

${entries(EDUCATION)}

## Stack

${STACK.map((s) => `- ${s.label}: ${s.items.join(', ')}`).join('\n')}

## Contact

- Email: ${CONTACT.email}
- GitHub: ${CONTACT.github.url}
- LinkedIn: ${CONTACT.linkedin.url}
`;

  return new Response(md, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
};
