import React, { useState } from 'react';

type Tool = {
  name: string;
  description: string;
  url: string;
  isExternal: boolean;
};

type Category = {
  title: string;
  tools: Tool[];
};

type ToolSearchReactProps = {
  categories: Category[];
};

export default function ToolSearchReact({ categories }: ToolSearchReactProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter categories and tools based on the search query
  const filteredCategories = categories.map(category => {
    return {
      title: category.title,
      tools: category.tools.filter(tool => {
        const titleMatch = tool.name.toLowerCase().includes(searchTerm.toLowerCase());
        const descMatch = tool.description.toLowerCase().includes(searchTerm.toLowerCase());
        return titleMatch || descMatch;
      })
    };
  }).filter(category => category.tools.length > 0);

  return (
    <>
      <div className="search-container mt-4 mb-8">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for tools (e.g., HR, Jira, IT)..."
          className="search-input"
        />
      </div>

      <div className="mt-4">
        {filteredCategories.length === 0 ? (
          <p className="text-center" style={{ color: 'var(--text-light)', padding: '2rem' }}>
            No tools found matching "{searchTerm}".
          </p>
        ) : (
          filteredCategories.map((category, idx) => (
            <div key={idx} className="tools-category mb-8">
              <h2>{category.title}</h2>
              <div className="grid grid-cols-3 mt-4">
                {category.tools.map((tool, tIdx) => (
                  <a
                    key={tIdx}
                    href={tool.url}
                    className="tool-card"
                    target={tool.isExternal ? "_blank" : "_self"}
                    rel={tool.isExternal ? "noopener noreferrer" : ""}
                  >
                    <div className="tool-content">
                      <h4>{tool.name}</h4>
                      <p>{tool.description}</p>
                    </div>
                    <div className="tool-arrow">
                      {tool.isExternal ? "↗" : "→"}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
