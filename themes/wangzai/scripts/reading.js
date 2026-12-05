'use strict';

const { stripHTML, unescapeHTML } = require('hexo-util');

hexo.extend.helper.register('note_summary', function (post) {
  if (post.description) return post.description;
  const paragraph = (post.content || '').match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
  return paragraph ? unescapeHTML(stripHTML(paragraph[1])).trim() : '';
});

hexo.extend.helper.register('reading_parts', function (post) {
  const content = post.content || '';
  const first = content.match(/^\s*(<h1\b[^>]*>[\s\S]*?<\/h1>)/i);
  const title = first && unescapeHTML(stripHTML(first[1])).trim();
  if (title && title.toLowerCase() === post.title.trim().toLowerCase()) {
    return { heading: first[1], body: content.slice(first[0].length) };
  }
  return { heading: '', body: content };
});
