import { DndContext, DragOverlay, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useState } from 'react';
import RetroColumn from './RetroColumn';
import RetroCard from './RetroCard';

const RetroBoard = ({ data, onDataChange, onConvertToAction, convertedThorns }) => {
  const [activeId, setActiveId] = useState(null);
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const findContainer = (id) => {
    if (id in data) {
      return id;
    }

    return Object.keys(data).find((key) =>
      data[key].some((item) => item.id === id)
    );
  };

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return;
    }

    const activeItems = data[activeContainer];
    const overItems = data[overContainer];
    const activeIndex = activeItems.findIndex((item) => item.id === active.id);
    const overIndex = overItems.findIndex((item) => item.id === over.id);

    let newIndex;
    if (over.id in data) {
      newIndex = overItems.length;
    } else {
      newIndex = overIndex >= 0 ? overIndex : overItems.length;
    }

    onDataChange({
      ...data,
      [activeContainer]: activeItems.filter((item) => item.id !== active.id),
      [overContainer]: [
        ...overItems.slice(0, newIndex),
        activeItems[activeIndex],
        ...overItems.slice(newIndex),
      ],
    });
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) {
      setActiveId(null);
      return;
    }

    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id);

    if (!activeContainer || !overContainer) {
      setActiveId(null);
      return;
    }

    const activeIndex = data[activeContainer].findIndex((item) => item.id === active.id);
    const overIndex = data[overContainer].findIndex((item) => item.id === over.id);

    if (activeIndex !== overIndex) {
      onDataChange({
        ...data,
        [overContainer]: arrayMove(data[overContainer], activeIndex, overIndex),
      });
    }

    setActiveId(null);
  };

  const handleAddCard = (columnId) => {
    const newCard = {
      id: Date.now(),
      text: 'New card - click to edit',
    };

    onDataChange({
      ...data,
      [columnId]: [...data[columnId], newCard],
    });
  };

  const handleEditCard = (cardId, newText) => {
    const container = findContainer(cardId);
    if (!container) return;

    const updatedItems = data[container].map((item) =>
      item.id === cardId ? { ...item, text: newText } : item
    );

    onDataChange({
      ...data,
      [container]: updatedItems,
    });
  };

  const handleDeleteCard = (cardId) => {
    const container = findContainer(cardId);
    if (!container) return;

    onDataChange({
      ...data,
      [container]: data[container].filter((item) => item.id !== cardId),
    });
  };

  const activeCard = activeId
    ? data[findContainer(activeId)]?.find((item) => item.id === activeId)
    : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <RetroColumn
          id="rose"
          title="Rose"
          emoji="🌹"
          cards={data.rose}
          onAddCard={() => handleAddCard('rose')}
          onEditCard={handleEditCard}
          onDeleteCard={handleDeleteCard}
        />
        <RetroColumn
          id="thorn"
          title="Thorn"
          emoji="🌵"
          cards={data.thorn}
          onAddCard={() => handleAddCard('thorn')}
          onEditCard={handleEditCard}
          onDeleteCard={handleDeleteCard}
          onConvertToAction={onConvertToAction}
          convertedThorns={convertedThorns}
        />
        <RetroColumn
          id="bud"
          title="Bud"
          emoji="🌱"
          cards={data.bud}
          onAddCard={() => handleAddCard('bud')}
          onEditCard={handleEditCard}
          onDeleteCard={handleDeleteCard}
          onConvertToAction={onConvertToAction}
          convertedThorns={convertedThorns}
        />
      </div>

      <DragOverlay>
        {activeCard ? (
          <div className="bg-white rounded-lg shadow-xl p-4 cursor-grabbing opacity-90">
            <p className="text-gray-800">{activeCard.text}</p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default RetroBoard;

// Made with Bob
