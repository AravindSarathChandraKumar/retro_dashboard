import { useState } from 'react';

const ActionItems = ({ items, onEdit, onDelete, onToggleComplete }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  const handleSaveEdit = (id) => {
    if (editText.trim()) {
      onEdit(id, editText);
      setEditingId(null);
    }
  };

  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit(id);
    } else if (e.key === 'Escape') {
      setEditingId(null);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">✅</span>
        <h2 className="text-2xl font-bold text-gray-800">Action Items</h2>
        <span className="ml-auto bg-blue-100 px-3 py-1 rounded-full text-sm font-semibold text-blue-700">
          {items.length}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mx-auto mb-4 text-gray-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
          <p className="text-lg font-medium">No action items yet</p>
          <p className="text-sm mt-2">Convert Thorn or Bud cards to create action items</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-2 border-blue-200 hover:shadow-md transition-shadow duration-200 group"
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={item.completed || false}
                  onChange={() => onToggleComplete(item.id)}
                  className="mt-1 h-5 w-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                
                <div className="flex-1">
                  {editingId === item.id ? (
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onBlur={() => handleSaveEdit(item.id)}
                      onKeyDown={(e) => handleKeyDown(e, item.id)}
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      rows="2"
                      autoFocus
                    />
                  ) : (
                    <p
                      className={`text-gray-800 cursor-text ${
                        item.completed ? 'line-through text-gray-500' : ''
                      }`}
                      onClick={() => handleStartEdit(item)}
                    >
                      {item.text}
                    </p>
                  )}
                  
                  {item.sourceText && (
                    <p className="text-xs text-gray-500 mt-2 italic">
                      From: "{item.sourceText}"
                    </p>
                  )}
                </div>

                <button
                  onClick={() => onDelete(item.id)}
                  className="text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
                  title="Delete action item"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActionItems;

// Made with Bob