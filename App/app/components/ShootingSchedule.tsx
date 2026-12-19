"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import NoteArt from "./NoteArt";
import { DAYS, INITIAL_SLOTS, NOTES, STAGES } from "../content/schedule";

const COLUMNS = DAYS.length;
const IDLE_HINT = "Pick a note, then a new spot. Escape cancels.";
/** Touch: hold this long to pick a note up (so a swipe still scrolls the page). */
const HOLD_MS = 220;
/** Touch: moving further than this before the hold ends means "scroll", not "drag". */
const SLOP_PX = 10;

interface Ghost {
  x: number;
  y: number;
  noteId: number;
  /** Size of the note, and of the board it sits in (for the cqw-based type sizes). */
  noteWidth: number;
  noteHeight: number;
  boardWidth: number;
}

const describeSlot = (index: number): string =>
  `${STAGES[Math.floor(index / COLUMNS)]}, ${DAYS[index % COLUMNS]}`;

/**
 * An original, fictional shooting schedule. Select a note, then a destination
 * (click, tap or keyboard), or drag with a mouse. Escape cancels; Reset restores.
 * No studio screenshots, assets or production data are used here.
 */
export default function ShootingSchedule(): React.ReactElement {
  const [slots, setSlots] = useState<(number | undefined)[]>(INITIAL_SLOTS);
  const [selected, setSelected] = useState<number | undefined>();
  const [dragFrom, setDragFrom] = useState<number | undefined>();
  const [dragOver, setDragOver] = useState<number | undefined>();
  const [status, setStatus] = useState("");
  const [ghost, setGhost] = useState<Ghost | undefined>();
  const [touchFrom, setTouchFrom] = useState<number | undefined>();
  const suppressClick = useRef(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const cancel = useCallback((): void => {
    setSelected(undefined);
    setStatus("Selection cancelled.");
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (selected !== undefined && event.key === "Escape") {
        cancel();
      }
    };
    globalThis.addEventListener("keydown", onKeyDown);
    return (): void => globalThis.removeEventListener("keydown", onKeyDown);
  }, [selected, cancel]);

  const place = (from: number, to: number): void => {
    const moving = slots[from];
    if (moving === undefined) {
      return;
    }
    if (from === to) {
      cancel();
      return;
    }
    const displaced = slots[to];
    const next = [...slots];
    next[from] = displaced;
    next[to] = moving;
    setSlots(next);
    setSelected(undefined);
    const title = NOTES[moving].title;
    setStatus(
      displaced === undefined
        ? `${title} moved to ${describeSlot(to)}.`
        : `${title} moved to ${describeSlot(to)}. Swapped with ${NOTES[displaced].title}.`,
    );
  };

  const choose = (index: number): void => {
    if (selected !== undefined) {
      place(selected, index);
      return;
    }
    const note = slots[index];
    if (note === undefined) {
      setStatus("Choose a shot first, then move it here.");
      return;
    }
    setSelected(index);
    setStatus(
      `${NOTES[note].title} selected. Choose a slot to move or swap, or press Escape to cancel.`,
    );
  };

  /**
   * Touch and pen drag. HTML5 drag-and-drop doesn't fire on touch screens, so
   * this is pointer-event based: hold a note briefly to lift it, drag, release
   * over a slot. A quick swipe still scrolls the page; a quick tap still selects.
   */
  const startTouchDrag = (
    event: React.PointerEvent<HTMLButtonElement>,
    index: number,
  ): void => {
    const noteId = slots[index];
    if (
      event.pointerType === "mouse" ||
      !event.isPrimary ||
      noteId === undefined
    ) {
      return;
    }
    const noteElement = event.currentTarget.querySelector<HTMLElement>(".note");
    const board = event.currentTarget.closest<HTMLElement>(".pad");
    if (!noteElement || !board) {
      return;
    }
    const { pointerId } = event;
    const { title } = NOTES[noteId];
    const startX = event.clientX;
    const startY = event.clientY;
    let x = startX;
    let y = startY;
    let dragging = false;

    const slotAt = (px: number, py: number): number | undefined => {
      const element = document
        .elementFromPoint(px, py)
        ?.closest<HTMLElement>("[data-slot]");
      return element ? Number(element.dataset.slot) : undefined;
    };

    const timer = globalThis.setTimeout(() => {
      dragging = true;
      setSelected(undefined);
      setTouchFrom(index);
      setGhost({
        x,
        y,
        noteId,
        noteWidth: noteElement.offsetWidth,
        noteHeight: noteElement.offsetHeight,
        boardWidth: board.offsetWidth,
      });
      setDragOver(index);
      setStatus(`${title} picked up. Drag it to a slot and let go.`);
    }, HOLD_MS);

    const stop = (): void => {
      globalThis.clearTimeout(timer);
      globalThis.removeEventListener("pointermove", onMove);
      globalThis.removeEventListener("pointerup", onUp);
      globalThis.removeEventListener("pointercancel", onCancel);
      globalThis.removeEventListener("touchmove", onTouchMove);
      setTouchFrom(undefined);
      setGhost(undefined);
      setDragOver(undefined);
    };

    // Once a note is lifted, stop the page from scrolling under the finger.
    function onTouchMove(touchEvent: TouchEvent): void {
      if (dragging && touchEvent.cancelable) {
        touchEvent.preventDefault();
      }
    }
    function onMove(moveEvent: PointerEvent): void {
      if (moveEvent.pointerId !== pointerId) {
        return;
      }
      x = moveEvent.clientX;
      y = moveEvent.clientY;
      if (!dragging) {
        if (Math.hypot(x - startX, y - startY) > SLOP_PX) {
          stop(); // it's a scroll, leave it to the browser
        }
        return;
      }
      setGhost((current) => (current ? { ...current, x, y } : current));
      setDragOver(slotAt(x, y));
    }
    function onUp(upEvent: PointerEvent): void {
      if (upEvent.pointerId !== pointerId) {
        return;
      }
      const wasDragging = dragging;
      const target = wasDragging
        ? slotAt(upEvent.clientX, upEvent.clientY)
        : undefined;
      stop();
      if (!wasDragging) {
        return; // a tap: the click handler selects as before
      }
      // The browser still sends a click after a drag; don't treat it as a tap.
      suppressClick.current = true;
      globalThis.setTimeout(() => {
        suppressClick.current = false;
      }, 400);
      if (target === undefined || target === index) {
        setStatus(`${title} put back.`);
        return;
      }
      place(index, target);
    }
    function onCancel(cancelEvent: PointerEvent): void {
      if (cancelEvent.pointerId === pointerId) {
        stop();
      }
    }

    globalThis.addEventListener("pointermove", onMove);
    globalThis.addEventListener("pointerup", onUp);
    globalThis.addEventListener("pointercancel", onCancel);
    globalThis.addEventListener("touchmove", onTouchMove, { passive: false });
  };

  const reset = (): void => {
    setSlots(INITIAL_SLOTS);
    setSelected(undefined);
    setStatus("Schedule reset to its starting layout.");
  };

  const onArrow = (event: React.KeyboardEvent, index: number): void => {
    const rows = STAGES.length;
    const row = Math.floor(index / COLUMNS);
    const column = index % COLUMNS;
    let target: number | undefined;
    switch (event.key) {
      case "ArrowRight": {
        target = column < COLUMNS - 1 ? index + 1 : undefined;
        break;
      }
      case "ArrowLeft": {
        target = column > 0 ? index - 1 : undefined;
        break;
      }
      case "ArrowDown": {
        target = row < rows - 1 ? index + COLUMNS : undefined;
        break;
      }
      case "ArrowUp": {
        target = row > 0 ? index - COLUMNS : undefined;
        break;
      }
      default: {
        return;
      }
    }
    event.preventDefault();
    if (target !== undefined) {
      buttons.current[target]?.focus();
    }
  };

  const selectedTitle =
    selected === undefined || slots[selected] === undefined
      ? undefined
      : NOTES[slots[selected]].title;

  return (
    <figure
      id="schedule"
      aria-label="An interactive, fictional shooting schedule"
    >
      <div className="pad">
        <div className="sheet">
          <div className="board-top">
            <span className="board-title">The shooting schedule</span>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset example schedule to its starting layout"
            >
              <span aria-hidden="true">↺</span> Reset
            </button>
          </div>
          <div
            className="schedule"
            role="group"
            aria-label="Fictional film schedule. Select a note, then choose a destination to move it or swap shots."
          >
            <div className="col-label" aria-hidden="true" />
            {DAYS.map((day) => (
              <div key={day} className="col-label" aria-hidden="true">
                <span>{day}</span>
              </div>
            ))}
            {STAGES.map((stage, row) => (
              <div key={stage} className="schedule-row">
                <div className="row-label" aria-hidden="true">
                  <span>{stage}</span>
                </div>
                {DAYS.map((day, column) => {
                  const index = row * COLUMNS + column;
                  const noteId = slots[index];
                  const note = noteId === undefined ? undefined : NOTES[noteId];
                  const isSelected = index === selected;
                  const label = `${describeSlot(index)}, ${note ? note.title : "empty"}`;
                  const action =
                    selected !== undefined && !isSelected
                      ? selectedTitle
                        ? `. Move ${selectedTitle} here`
                        : ""
                      : "";
                  return (
                    <button
                      key={day}
                      ref={(element) => {
                        buttons.current[index] = element;
                      }}
                      type="button"
                      className={`slot${selected !== undefined && !isSelected ? " target" : ""}${dragOver === index ? " dragover" : ""}${touchFrom === index ? " lifted" : ""}`}
                      aria-pressed={isSelected}
                      aria-label={label + action}
                      data-slot={index}
                      draggable={note !== undefined}
                      onPointerDown={(event) => startTouchDrag(event, index)}
                      onClick={() => {
                        if (suppressClick.current) {
                          suppressClick.current = false;
                          return;
                        }
                        choose(index);
                      }}
                      onKeyDown={(event) => onArrow(event, index)}
                      onDragStart={(event) => {
                        setDragFrom(index);
                        event.dataTransfer.setData("text/plain", String(index));
                        event.dataTransfer.effectAllowed = "move";
                      }}
                      onDragOver={(event) => {
                        if (dragFrom !== undefined) {
                          event.preventDefault();
                          setDragOver(index);
                        }
                      }}
                      onDragLeave={() => setDragOver(undefined)}
                      onDrop={(event) => {
                        event.preventDefault();
                        if (dragFrom !== undefined) {
                          place(dragFrom, index);
                        }
                        setDragFrom(undefined);
                        setDragOver(undefined);
                      }}
                      onDragEnd={() => {
                        setDragFrom(undefined);
                        setDragOver(undefined);
                      }}
                    >
                      {note ? (
                        <span
                          className="note"
                          style={
                            {
                              "--sticky": note.colour,
                              "--rot": `${note.tilt}deg`,
                            } as React.CSSProperties
                          }
                        >
                          <NoteArt shapes={note.art} />
                          <span className="caption">{note.title}</span>
                        </span>
                      ) : (
                        <span className="vacancy">
                          <b aria-hidden="true">+</b>Open
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption>
        <span className="illustration-tag">Illustration</span> Original art and
        fictional shots, not production data.
        <span className="hint" role="status" aria-live="polite">
          {status || IDLE_HINT}
        </span>
      </figcaption>
      {ghost && typeof document !== "undefined"
        ? createPortal(
            <span
              className="drag-ghost"
              aria-hidden="true"
              style={{ left: ghost.x, top: ghost.y, width: ghost.boardWidth }}
            >
              <span
                className="note"
                style={
                  {
                    "--sticky": NOTES[ghost.noteId].colour,
                    "--rot": `${NOTES[ghost.noteId].tilt}deg`,
                    width: ghost.noteWidth,
                    height: ghost.noteHeight,
                  } as React.CSSProperties
                }
              >
                <NoteArt shapes={NOTES[ghost.noteId].art} />
                <span className="caption">{NOTES[ghost.noteId].title}</span>
              </span>
            </span>,
            document.body,
          )
        : undefined}
    </figure>
  );
}
