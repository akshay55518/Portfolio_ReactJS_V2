import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Grip, Move, RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'akshay-portfolio-card-layout-v1';
const CARD_SELECTOR = '[data-card-id]';
const LAYOUT_ITEM_SELECTOR = '[data-card-id], [data-layout-anchor-id]';
const ORDER_KEY = '__order';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const getLayoutItemId = (item) => item.dataset.cardId ?? item.dataset.layoutAnchorId;
const getLayoutItems = () => [...document.querySelectorAll(LAYOUT_ITEM_SELECTOR)];

const getLayoutOrder = (layout) => {
  const itemIds = getLayoutItems().map(getLayoutItemId);
  const savedOrder = Array.isArray(layout[ORDER_KEY]) ? layout[ORDER_KEY] : [];
  const availableIds = new Set(itemIds);
  const order = [...new Set(savedOrder.filter((id) => availableIds.has(id)))];
  return [...order, ...itemIds.filter((id) => !order.includes(id))];
};

const applyLayoutOrder = (layout) => {
  const items = getLayoutItems();
  const savedOrder = layout[ORDER_KEY];
  if (!Array.isArray(savedOrder) || savedOrder.length === 0) {
    items.forEach((item) => item.style.removeProperty('order'));
    return;
  }

  const order = getLayoutOrder(layout);
  items.forEach((item) => {
    item.style.order = String(order.indexOf(getLayoutItemId(item)));
  });
};

const getCardSpan = (card, savedSpan) => {
  if (Number.isInteger(savedSpan)) return savedSpan;
  const match = getComputedStyle(card).gridColumnStart.match(/span\s+(\d+)/);
  return match ? Number(match[1]) : 12;
};

const normalizeLayout = (value) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new TypeError('Saved card layout must be an object.');
  }

  return Object.fromEntries(
    Object.entries(value).flatMap(([id, entry]) => {
      if (id === ORDER_KEY) {
        return Array.isArray(entry)
          ? [[id, [...new Set(entry.filter((itemId) => typeof itemId === 'string'))]]]
          : [];
      }
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return [];

      const size = {};
      if (Number.isInteger(entry.span) && entry.span >= 3 && entry.span <= 12) {
        size.span = entry.span;
      }
      if (Number.isFinite(entry.minHeight) && entry.minHeight >= 120 && entry.minHeight <= 3000) {
        size.minHeight = entry.minHeight;
      }
      if (Number.isFinite(entry.width) && entry.width >= 240 && entry.width <= 3000) {
        size.width = entry.width;
      }

      return Object.keys(size).length ? [[id, size]] : [];
    }),
  );
};

const applyLayout = (layout) => {
  const narrowViewport = window.matchMedia('(max-width: 960px)').matches;
  const stackedViewport = window.matchMedia('(max-width: 760px)').matches;

  document.querySelectorAll(CARD_SELECTOR).forEach((card) => {
    const savedSize = layout[card.dataset.cardId];
    card.classList.toggle('card-custom-sized', Boolean(savedSize));
    if (!savedSize) return;

    if (card.closest('.bento') && Number.isInteger(savedSize.span)) {
      if (stackedViewport) {
        card.style.removeProperty('grid-column');
      } else {
        const span = narrowViewport ? Math.max(6, savedSize.span) : savedSize.span;
        card.style.gridColumn = `span ${span}`;
      }
    } else if (Number.isFinite(savedSize.width)) {
      card.style.width = `${savedSize.width}px`;
      card.style.maxWidth = '100%';
      card.style.marginInline = 'auto';
    }

    if (Number.isFinite(savedSize.minHeight)) {
      card.style.minHeight = `${savedSize.minHeight}px`;
    }
  });
};

export const CardResizeHandle = ({ label }) => (
  <button
    className="card-resize-handle"
    type="button"
    data-resize-handle
    aria-label={`Resize ${label} card; use arrow keys to adjust`}
    aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
    title="Drag to resize, or focus and use the arrow keys"
  >
    <Move size={15} aria-hidden="true" />
  </button>
);

export const CardMoveHandle = ({ label }) => (
  <button
    className="card-move-handle"
    type="button"
    data-move-handle
    aria-label={`Move ${label} card; use arrow keys to reposition`}
    aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
    title="Drag to move, or focus and use the arrow keys"
  >
    <Grip size={15} aria-hidden="true" />
  </button>
);

const CardLayoutEditor = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [hasCustomPositions, setHasCustomPositions] = useState(false);
  const [status, setStatus] = useState('');
  const layoutRef = useRef({});

  const persistLayout = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(layoutRef.current));
      setStatus('');
    } catch (error) {
      console.error('Unable to save the portfolio card layout:', error);
      setStatus('Could not save the layout in this browser.');
    }
  }, []);

  useEffect(() => {
    try {
      const savedLayout = window.localStorage.getItem(STORAGE_KEY);
      if (savedLayout) {
        layoutRef.current = normalizeLayout(JSON.parse(savedLayout));
        setHasCustomPositions(
          Array.isArray(layoutRef.current[ORDER_KEY]) && layoutRef.current[ORDER_KEY].length > 0,
        );
      }
    } catch (error) {
      console.error('Unable to load the saved portfolio card layout:', error);
      setStatus('Could not load the saved layout.');
    }

    applyLayout(layoutRef.current);
    const handleResize = () => applyLayout(layoutRef.current);
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const gridMode = isEditing || hasCustomPositions;
    root.classList.toggle('layout-edit-mode', isEditing);
    root.classList.toggle('layout-grid-mode', gridMode);
    if (gridMode) applyLayoutOrder(layoutRef.current);
  }, [hasCustomPositions, isEditing]);

  useEffect(() => () => {
    document.documentElement.classList.remove('layout-edit-mode', 'layout-grid-mode');
  }, []);

  useEffect(() => {
    if (!isEditing) return undefined;

    let resizeDrag = null;
    let moveDrag = null;
    let moveScrollFrame = 0;
    let movePointer = null;

    const beginResize = (event) => {
      if (event.button !== 0 || !(event.target instanceof Element)) return;
      const handle = event.target.closest('[data-resize-handle]');
      const card = handle?.closest(CARD_SELECTOR);
      if (!handle || !card) return;

      const id = card.dataset.cardId;
      const cardGrid = card.closest('.bento');
      const grid = cardGrid
        ? document.documentElement.classList.contains('layout-grid-mode')
          ? document.querySelector('.wrap')
          : cardGrid
        : null;
      const savedSize = layoutRef.current[id] ?? {};
      let columnStep = 1;

      if (grid) {
        const gridStyle = getComputedStyle(grid);
        const columns = gridStyle.gridTemplateColumns.split(/\s+/).length;
        const gap = Number.parseFloat(gridStyle.columnGap) || 0;
        columnStep = (grid.clientWidth - gap * (columns - 1)) / columns + gap;
      }

      resizeDrag = {
        card,
        grid,
        handle,
        id,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startSpan: grid ? getCardSpan(card, savedSize.span) : null,
        startWidth: card.getBoundingClientRect().width,
        containerWidth: card.parentElement.getBoundingClientRect().width,
        columnStep,
        minHeight: savedSize.minHeight ?? card.getBoundingClientRect().height,
      };

      event.preventDefault();
      handle.setPointerCapture(event.pointerId);
      card.classList.add('card-resizing');
    };

    const beginMove = (event) => {
      if (event.button !== 0 || !(event.target instanceof Element)) return;
      const handle = event.target.closest('[data-move-handle]');
      const card = handle?.closest(CARD_SELECTOR);
      if (!handle || !card) return;

      const rect = card.getBoundingClientRect();
      const preview = card.cloneNode(true);
      preview.removeAttribute('id');
      preview.removeAttribute('data-card-id');
      preview.removeAttribute('data-layout-anchor-id');
      preview.setAttribute('aria-hidden', 'true');
      preview.inert = true;
      preview.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
      preview.querySelectorAll('[data-card-id], [data-layout-anchor-id]').forEach((element) => {
        element.removeAttribute('data-card-id');
        element.removeAttribute('data-layout-anchor-id');
      });
      preview.querySelectorAll('[data-move-handle], [data-resize-handle]').forEach((element) => {
        element.remove();
      });
      preview.classList.add('card-drag-preview');
      preview.style.left = `${rect.left}px`;
      preview.style.top = `${rect.top}px`;
      preview.style.width = `${rect.width}px`;
      preview.style.height = `${rect.height}px`;
      preview.style.visibility = 'hidden';
      document.body.append(preview);

      const rootStyle = document.documentElement.style;
      moveDrag = {
        card,
        id: card.dataset.cardId,
        handle,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        pointerOffsetX: event.clientX - rect.left,
        pointerOffsetY: event.clientY - rect.top,
        preview,
        pointerEvents: card.style.pointerEvents,
        scrollBehavior: rootStyle.getPropertyValue('scroll-behavior'),
        scrollBehaviorPriority: rootStyle.getPropertyPriority('scroll-behavior'),
        hasMoved: false,
        targetId: null,
        targetElement: null,
        after: false,
      };

      event.preventDefault();
      handle.setPointerCapture(event.pointerId);
      card.classList.add('card-moving');
      card.style.pointerEvents = 'none';
      rootStyle.setProperty('scroll-behavior', 'auto', 'important');
    };

    const resizeCard = (event) => {
      if (!resizeDrag || event.pointerId !== resizeDrag.pointerId) return;

      const nextSize = { ...(layoutRef.current[resizeDrag.id] ?? {}) };
      if (resizeDrag.grid && !window.matchMedia('(max-width: 760px)').matches) {
        const minSpan = window.matchMedia('(max-width: 960px)').matches ? 6 : 3;
        const spanDelta = Math.round((event.clientX - resizeDrag.startX) / resizeDrag.columnStep);
        nextSize.span = clamp(resizeDrag.startSpan + spanDelta, minSpan, 12);
        resizeDrag.card.style.gridColumn = `span ${nextSize.span}`;
      } else if (!resizeDrag.grid) {
        const minWidth = Math.min(240, resizeDrag.containerWidth);
        nextSize.width = clamp(
          resizeDrag.startWidth + event.clientX - resizeDrag.startX,
          minWidth,
          resizeDrag.containerWidth,
        );
        resizeDrag.card.style.width = `${nextSize.width}px`;
        resizeDrag.card.style.maxWidth = '100%';
        resizeDrag.card.style.marginInline = 'auto';
      }

      nextSize.minHeight = clamp(
        resizeDrag.minHeight + event.clientY - resizeDrag.startY,
        120,
        3000,
      );
      resizeDrag.card.style.minHeight = `${nextSize.minHeight}px`;
      layoutRef.current[resizeDrag.id] = nextSize;
      resizeDrag.card.classList.add('card-custom-sized');
    };

    const updateMoveTarget = (x, y) => {
      if (!moveDrag || !moveDrag.hasMoved) return;

      const target = document.elementFromPoint(x, y);
      let layoutItem = target instanceof Element ? target.closest(LAYOUT_ITEM_SELECTOR) : null;
      let targetId = layoutItem ? getLayoutItemId(layoutItem) : null;
      let isValidTarget = targetId && targetId !== moveDrag.id && targetId !== 'nav';

      if (!isValidTarget) {
        const nearest = getLayoutItems()
          .filter((item) => {
            const id = getLayoutItemId(item);
            return id !== moveDrag.id && id !== 'nav';
          })
          .map((item) => {
            const rect = item.getBoundingClientRect();
            const dx = x < rect.left ? rect.left - x : x > rect.right ? x - rect.right : 0;
            const dy = y < rect.top ? rect.top - y : y > rect.bottom ? y - rect.bottom : 0;
            return { item, distance: dx * dx + dy * dy };
          })
          .sort((first, second) => first.distance - second.distance)[0];

        layoutItem = nearest?.item ?? null;
        targetId = layoutItem ? getLayoutItemId(layoutItem) : null;
        isValidTarget = Boolean(targetId);
      }

      if (moveDrag.targetElement !== layoutItem) {
        moveDrag.targetElement?.classList.remove('card-drop-target');
        moveDrag.targetElement = isValidTarget ? layoutItem : null;
      }

      if (!isValidTarget) {
        moveDrag.targetId = null;
        return;
      }

      moveDrag.targetId = targetId;
      if (targetId === 'footer') {
        moveDrag.after = false;
        return;
      }

      const rect = layoutItem.getBoundingClientRect();
      const xOffset = (x - (rect.left + rect.width / 2)) / rect.width;
      const yOffset = (y - (rect.top + rect.height / 2)) / rect.height;
      moveDrag.after = Math.abs(xOffset) > Math.abs(yOffset)
        ? xOffset > 0
        : yOffset > 0;
      layoutItem.classList.add('card-drop-target');
    };

    const autoScroll = () => {
      moveScrollFrame = 0;
      if (!moveDrag || !movePointer) return;

      const edgeSize = 80;
      let scrollDelta = 0;
      if (movePointer.y < edgeSize) {
        scrollDelta = -Math.min(24, Math.ceil((edgeSize - movePointer.y) / 3));
      } else if (movePointer.y > window.innerHeight - edgeSize) {
        scrollDelta = Math.min(24, Math.ceil((movePointer.y - (window.innerHeight - edgeSize)) / 3));
      }

      if (!scrollDelta) return;

      const previousScrollY = window.scrollY;
      window.scrollTo(0, previousScrollY + scrollDelta);
      if (window.scrollY !== previousScrollY) {
        updateMoveTarget(movePointer.x, movePointer.y);
        moveScrollFrame = window.requestAnimationFrame(autoScroll);
      }
    };

    const moveCard = (event) => {
      if (!moveDrag || event.pointerId !== moveDrag.pointerId) return;

      movePointer = { x: event.clientX, y: event.clientY };
      if (
        !moveDrag.hasMoved
        && Math.hypot(event.clientX - moveDrag.startX, event.clientY - moveDrag.startY) >= 8
      ) {
        moveDrag.hasMoved = true;
      }
      if (!moveDrag.hasMoved) return;

      moveDrag.preview.style.visibility = 'visible';
      moveDrag.preview.style.left = `${event.clientX - moveDrag.pointerOffsetX}px`;
      moveDrag.preview.style.top = `${event.clientY - moveDrag.pointerOffsetY}px`;
      updateMoveTarget(movePointer.x, movePointer.y);
      if (
        !moveScrollFrame
        && (movePointer.y < 80 || movePointer.y > window.innerHeight - 80)
      ) {
        moveScrollFrame = window.requestAnimationFrame(autoScroll);
      }
    };

    const endResize = (event) => {
      if (!resizeDrag || (event.pointerId !== undefined && event.pointerId !== resizeDrag.pointerId)) return;
      resizeDrag.card.classList.remove('card-resizing');
      resizeDrag = null;
      persistLayout();
    };

    const endMove = (event) => {
      if (!moveDrag || (event.pointerId !== undefined && event.pointerId !== moveDrag.pointerId)) return;

      const completedMove = event.type === 'pointerup';
      const currentDrag = moveDrag;
      currentDrag.preview.remove();
      currentDrag.card.classList.remove('card-moving');
      currentDrag.card.style.pointerEvents = currentDrag.pointerEvents;
      currentDrag.targetElement?.classList.remove('card-drop-target');
      if (currentDrag.scrollBehavior) {
        document.documentElement.style.setProperty(
          'scroll-behavior',
          currentDrag.scrollBehavior,
          currentDrag.scrollBehaviorPriority,
        );
      } else {
        document.documentElement.style.removeProperty('scroll-behavior');
      }
      moveDrag = null;
      movePointer = null;
      if (moveScrollFrame) {
        window.cancelAnimationFrame(moveScrollFrame);
        moveScrollFrame = 0;
      }

      if (!completedMove || !currentDrag.targetId) return;

      const order = getLayoutOrder(layoutRef.current);
      const sourceIndex = order.indexOf(currentDrag.id);
      const targetIndex = order.indexOf(currentDrag.targetId);
      if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return;

      order.splice(sourceIndex, 1);
      const insertionIndex = order.indexOf(currentDrag.targetId) + (currentDrag.after ? 1 : 0);
      order.splice(insertionIndex, 0, currentDrag.id);
      layoutRef.current[ORDER_KEY] = order;
      setHasCustomPositions(true);
      applyLayoutOrder(layoutRef.current);
      persistLayout();
    };

    const resizeWithKeyboard = (event) => {
      if (!(event.target instanceof Element)) return;

      const moveHandle = event.target.closest('[data-move-handle]');
      const moveCardElement = moveHandle?.closest(CARD_SELECTOR);
      if (moveHandle && moveCardElement) {
        const direction = {
          ArrowLeft: -1,
          ArrowUp: -1,
          ArrowRight: 1,
          ArrowDown: 1,
        }[event.key];
        if (!direction) return;

        const order = getLayoutOrder(layoutRef.current);
        const currentIndex = order.indexOf(moveCardElement.dataset.cardId);
        if (currentIndex < 0) return;

        event.preventDefault();
        const nextIndex = clamp(currentIndex + direction, 1, order.length - 2);
        if (nextIndex === currentIndex) return;

        const [id] = order.splice(currentIndex, 1);
        order.splice(nextIndex, 0, id);
        layoutRef.current[ORDER_KEY] = order;
        setHasCustomPositions(true);
        applyLayoutOrder(layoutRef.current);
        persistLayout();
        return;
      }

      const resizeHandle = event.target.closest('[data-resize-handle]');
      const card = resizeHandle?.closest(CARD_SELECTOR);
      if (!resizeHandle || !card) return;

      const deltas = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -24],
        ArrowDown: [0, 24],
      };
      const delta = deltas[event.key];
      if (!delta) return;

      const id = card.dataset.cardId;
      const grid = card.closest('.bento');
      const stackedViewport = window.matchMedia('(max-width: 760px)').matches;
      if (grid && delta[0] && stackedViewport && !delta[1]) return;

      event.preventDefault();
      const nextSize = { ...(layoutRef.current[id] ?? {}) };

      if (grid && delta[0] && !stackedViewport) {
        const minSpan = window.matchMedia('(max-width: 960px)').matches ? 6 : 3;
        nextSize.span = clamp(getCardSpan(card, nextSize.span) + delta[0], minSpan, 12);
        card.style.gridColumn = `span ${nextSize.span}`;
      } else if (!grid && delta[0]) {
        const containerWidth = card.parentElement.getBoundingClientRect().width;
        const currentWidth = nextSize.width ?? card.getBoundingClientRect().width;
        nextSize.width = clamp(currentWidth + delta[0] * 24, Math.min(240, containerWidth), containerWidth);
        card.style.width = `${nextSize.width}px`;
        card.style.maxWidth = '100%';
        card.style.marginInline = 'auto';
      }

      if (delta[1]) {
        const currentHeight = nextSize.minHeight ?? card.getBoundingClientRect().height;
        nextSize.minHeight = clamp(currentHeight + delta[1], 120, 3000);
        card.style.minHeight = `${nextSize.minHeight}px`;
      }

      card.classList.add('card-custom-sized');
      layoutRef.current[id] = nextSize;
      persistLayout();
    };

    window.addEventListener('pointerdown', beginResize);
    window.addEventListener('pointerdown', beginMove);
    window.addEventListener('pointermove', resizeCard);
    window.addEventListener('pointermove', moveCard);
    window.addEventListener('pointerup', endResize);
    window.addEventListener('pointerup', endMove);
    window.addEventListener('pointercancel', endResize);
    window.addEventListener('pointercancel', endMove);
    window.addEventListener('keydown', resizeWithKeyboard);

    return () => {
      window.removeEventListener('pointerdown', beginResize);
      window.removeEventListener('pointerdown', beginMove);
      window.removeEventListener('pointermove', resizeCard);
      window.removeEventListener('pointermove', moveCard);
      window.removeEventListener('pointerup', endResize);
      window.removeEventListener('pointerup', endMove);
      window.removeEventListener('pointercancel', endResize);
      window.removeEventListener('pointercancel', endMove);
      window.removeEventListener('keydown', resizeWithKeyboard);
      if (resizeDrag) resizeDrag.card.classList.remove('card-resizing');
      if (moveDrag) {
        moveDrag.preview.remove();
        moveDrag.card.classList.remove('card-moving');
        moveDrag.card.style.pointerEvents = moveDrag.pointerEvents;
        moveDrag.targetElement?.classList.remove('card-drop-target');
        if (moveDrag.scrollBehavior) {
          document.documentElement.style.setProperty(
            'scroll-behavior',
            moveDrag.scrollBehavior,
            moveDrag.scrollBehaviorPriority,
          );
        } else {
          document.documentElement.style.removeProperty('scroll-behavior');
        }
      }
      if (moveScrollFrame) window.cancelAnimationFrame(moveScrollFrame);
    };
  }, [isEditing, persistLayout]);

  const resetLayout = () => {
    layoutRef.current = {};
    document.querySelectorAll(CARD_SELECTOR).forEach((card) => {
      card.style.removeProperty('grid-column');
      card.style.removeProperty('width');
      card.style.removeProperty('max-width');
      card.style.removeProperty('margin-inline');
      card.style.removeProperty('min-height');
      card.classList.remove('card-custom-sized');
    });
    getLayoutItems().forEach((item) => item.style.removeProperty('order'));
    setHasCustomPositions(false);

    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setStatus('');
    } catch (error) {
      console.error('Unable to clear the saved portfolio card layout:', error);
      setStatus('Cards reset, but saved sizes could not be cleared.');
    }
  };

  return (
    <aside className={`layout-toolbar${isEditing ? ' is-editing' : ''}`} aria-label="Card layout controls">
      {isEditing && <span className="layout-help mono">Drag grip anywhere · corner to resize</span>}
      {isEditing && (
        <button className="layout-reset" type="button" onClick={resetLayout}>
          <RotateCcw size={14} aria-hidden="true" />
          Reset
        </button>
      )}
      <button
        className="layout-toggle"
        type="button"
        onClick={() => setIsEditing((editing) => !editing)}
        aria-pressed={isEditing}
      >
        {isEditing ? <Check size={16} aria-hidden="true" /> : <Move size={16} aria-hidden="true" />}
        {isEditing ? 'Done' : 'Arrange cards'}
      </button>
      {isEditing && status && (
        <span className="layout-save-status mono" role="status" aria-live="polite">
          {status}
        </span>
      )}
    </aside>
  );
};

export default CardLayoutEditor;
