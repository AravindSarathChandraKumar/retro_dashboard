import { useState } from 'react';
import UploadPanel from './components/UploadPanel';
import RetroBoard from './components/RetroBoard';
import ActionItems from './components/ActionItems';

function App() {
  const [boardData, setBoardData] = useState({
    rose: [],
    thorn: [],
    bud: [],
  });

  const [actionItems, setActionItems] = useState([]);
  const [convertedThorns, setConvertedThorns] = useState(new Set());

  const handleUpload = (jsonData) => {
    // Transform uploaded data to ensure proper structure
    const transformedData = {
      rose: jsonData.rose || [],
      thorn: jsonData.thorn || [],
      bud: jsonData.bud || [],
    };
    setBoardData(transformedData);
    
    // Load action items if present
    setActionItems(jsonData.actionItems || []);
    
    // Track which thorns have been converted
    const converted = new Set();
    (jsonData.actionItems || []).forEach(item => {
      if (item.sourceId) {
        converted.add(item.sourceId);
      }
    });
    setConvertedThorns(converted);
  };

  const handleExport = (exportType = 'all') => {
    let dataToExport;
    
    switch (exportType) {
      case 'board':
        dataToExport = boardData;
        break;
      case 'actions':
        dataToExport = { actionItems };
        break;
      case 'all':
      default:
        dataToExport = { ...boardData, actionItems };
        break;
    }
    
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `retroflow-export-${exportType}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleConvertToAction = (thornId, thornText) => {
    if (convertedThorns.has(thornId)) return;
    
    const newActionItem = {
      id: Date.now(),
      text: `Action: ${thornText}`,
      sourceText: thornText,
      sourceId: thornId,
      completed: false,
    };
    
    setActionItems([...actionItems, newActionItem]);
    setConvertedThorns(new Set([...convertedThorns, thornId]));
  };

  const handleEditActionItem = (itemId, newText) => {
    setActionItems(actionItems.map(item =>
      item.id === itemId ? { ...item, text: newText } : item
    ));
  };

  const handleDeleteActionItem = (itemId) => {
    const item = actionItems.find(a => a.id === itemId);
    if (item && item.sourceId) {
      setConvertedThorns(prev => {
        const newSet = new Set(prev);
        newSet.delete(item.sourceId);
        return newSet;
      });
    }
    setActionItems(actionItems.filter(item => item.id !== itemId));
  };

  const handleToggleComplete = (itemId) => {
    setActionItems(actionItems.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    ));
  };

  const hasData = boardData.rose.length > 0 || boardData.thorn.length > 0 || boardData.bud.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <UploadPanel onUpload={handleUpload} onExport={handleExport} />
        
        {hasData ? (
          <>
            <RetroBoard
              data={boardData}
              onDataChange={setBoardData}
              onConvertToAction={handleConvertToAction}
              convertedThorns={convertedThorns}
            />
            <ActionItems
              items={actionItems}
              onEdit={handleEditActionItem}
              onDelete={handleDeleteActionItem}
              onToggleComplete={handleToggleComplete}
            />
          </>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="flex justify-center mb-6">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Bob the Builder - Hard Hat */}
                  <circle cx="60" cy="45" r="35" fill="#FFD700"/>
                  <ellipse cx="60" cy="45" rx="38" ry="8" fill="#FFA500"/>
                  
                  {/* Face */}
                  <circle cx="60" cy="65" r="25" fill="#FFE4B5"/>
                  
                  {/* Eyes */}
                  <circle cx="52" cy="62" r="3" fill="#000"/>
                  <circle cx="68" cy="62" r="3" fill="#000"/>
                  
                  {/* Smile */}
                  <path d="M 50 70 Q 60 75 70 70" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  
                  {/* Tool Belt */}
                  <rect x="40" y="85" width="40" height="8" fill="#8B4513" rx="2"/>
                  <rect x="55" y="88" width="10" height="15" fill="#C0C0C0"/>
                  
                  {/* Wrench */}
                  <g transform="translate(85, 75) rotate(45)">
                    <rect x="0" y="0" width="4" height="20" fill="#C0C0C0"/>
                    <circle cx="2" cy="0" r="3" fill="#C0C0C0"/>
                  </g>
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                No Data Yet - Let's Build Something!
              </h2>
              <p className="text-gray-600 mb-6">
                Upload a JSON file to get started with your retrospective board, or add cards manually using the buttons in each column.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 text-left">
                <p className="text-sm font-semibold text-gray-700 mb-2">Expected JSON format:</p>
                <pre className="text-xs text-gray-600 overflow-x-auto">
{`{
  "rose": [
    {
      "id": 1,
      "text": "Deployment automation improved"
    }
  ],
  "thorn": [
    {
      "id": 2,
      "text": "MQ retry failures during peak traffic"
    }
  ],
  "bud": [
    {
      "id": 3,
      "text": "Investigate AI log monitoring"
    }
  ]
}`}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

// Made with Bob
