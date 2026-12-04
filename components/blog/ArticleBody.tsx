/**
 * Article body. The HTML comes from the dashboard's rich text editor, is
 * sanitized by the API on save and gets heading ids in prepareArticle().
 */
export default function ArticleBody({ html }: { html: string }) {
  return <div className="rich-content" dangerouslySetInnerHTML={{ __html: html }} />;
}
