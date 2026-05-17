import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import RetroCard from './RetroCard';

const RetroColumn = ({ id, title, emoji, cards, onAddCard, onEditCard, onDeleteCard, onConvertToAction, convertedThorns }) => {
  const { setNodeRef } = useDroppable({ id });

  const getColumnColor = () => {
    switch (id) {
      case 'rose':
        return 'bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200';
      case 'thorn':
        return 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200';
      case 'bud':
        return 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getButtonColor = () => {
    switch (id) {
      case 'rose':
        return 'bg-rose-500 hover:bg-rose-600';
      case 'thorn':
        return 'bg-amber-500 hover:bg-amber-600';
      case 'bud':
        return 'bg-green-500 hover:bg-green-600';
      default:
        return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  return (
    <div className={`rounded-xl border-2 ${getColumnColor()} p-4 flex flex-col h-full min-h-[500px]`}>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-3xl">{emoji}</span>
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <span className="ml-auto bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-600">
          {cards.length}
        </span>
      </div>

      <div ref={setNodeRef} className="flex-1 overflow-y-auto mb-4 min-h-[300px]">
        <SortableContext items={cards.map(card => card.id)} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <RetroCard
              key={card.id}
              id={card.id}
              text={card.text}
              onEdit={onEditCard}
              onDelete={onDeleteCard}
              columnType={id}
              onConvertToAction={onConvertToAction}
              isConverted={convertedThorns?.has(card.id)}
            />
          ))}
        </SortableContext>
      </div>

      <button
        onClick={onAddCard}
        className={`w-full ${getButtonColor()} text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
            clipRule="evenodd"
          />
        </svg>
        Add {title}
      </button>
    </div>
  );
};

export default RetroColumn;

// Made with Bob
