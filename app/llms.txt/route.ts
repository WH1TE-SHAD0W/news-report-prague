import { SITE, SUMMARY, SUMMARY_MORE } from '@/lib/content';

export const dynamic = 'force-static';
export function GET() {
  const text = `# Prague train collision, 17 November 2026\n\n> ${SUMMARY[0]}\n\n- [${SITE.title}](${SITE.url}/): ${SUMMARY[1]} ${SUMMARY[2]}\n\n${SUMMARY_MORE.join('\n\n')}\n\nBy ${SITE.author}, drawing on a video by Unfold: ${SITE.video.url}\n`;
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
