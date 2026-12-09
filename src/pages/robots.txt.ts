// robots.txt: every crawler may read every page, AI search and assistant crawlers included.
import type { APIRoute } from 'astro';
import { BASE } from '../lib/site';

const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot',
];

export const GET: APIRoute = () => {
  const groups = ['User-agent: *\nAllow: /', ...AI_CRAWLERS.map((bot) => `User-agent: ${bot}\nAllow: /`)];
  const body = `${groups.join('\n\n')}\n\nSitemap: ${BASE}sitemap-index.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
