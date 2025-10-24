import { useLocation } from "react-router-dom";

export default function ArticlePage() {
  const location = useLocation();
  const { article } = location.state || {};

  if (!article) {
    return <div className="text-center mt-10 text-gray-600">No article found.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-4 text-gray-800 leading-relaxed font-sans">
      <h1 className="text-3xl font-semibold mb-2 border-b pb-2">{article.title}</h1>
      <p className="text-sm text-gray-600 mb-4">
        <strong>Author:</strong> {article.author || "Unknown author"} <br />
        {article.publishedAt && (
          <span>
            <strong>Published:</strong>{" "}
            {new Date(article.publishedAt).toLocaleDateString()}
          </span>
        )}
      </p>
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          className="w-full rounded mb-4"
        />
      )}
      <p>{article.content}</p>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline block mt-4"
      >
        Read original article
      </a>
    </div>
  );
}
