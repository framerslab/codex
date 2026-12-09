import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { describe, it, expect } from 'vitest';
import { extractTags } from '../scripts/build-index.mjs';

const ROOT = path.join(__dirname, '..');

describe('build-index tag extraction', () => {
  it('preserves top-level tags and plural taxonomy topics alongside legacy singular fields', () => {
    const tags = extractTags({
      tags: ['boxing', 'building-up', 'quarry-school', 'boxing'],
      taxonomy: {
        topics: ['boxing', 'building-up', 'conditioning'],
        subtopics: ['aerobic-base'],
        topic: ['legacy-topic'],
        subtopic: 'legacy-subtopic',
      },
    });
    expect(tags).toEqual([
      'boxing',
      'building-up',
      'quarry-school',
      'conditioning',
      'aerobic-base',
      'legacy-topic',
      'legacy-subtopic',
    ]);
  });

  it('retains declared tags from a mirrored Quarry School lesson file', () => {
    const lessonPath = path.join(ROOT, 'weaves', 'boxing', 'building-up', 'an-aerobic-base.md');
    const parsed = matter(fs.readFileSync(lessonPath, 'utf8'));
    const tags = extractTags(parsed.data);
    expect(tags).toContain('boxing');
    expect(tags).toContain('building-up');
    expect(tags).toContain('quarry-school');
  });
});
