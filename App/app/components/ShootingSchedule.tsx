"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import NoteArt from "./NoteArt";
import { DAYS, INITIAL_SLOTS, NOTES, STAGES } from "../content/schedule";

const COLUMNS = DAYS.length;
const IDLE_HINT = "Pick a note, then a new spot. Escape cancels.";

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
                      className={`slot${selected !== undefined && !isSelected ? " target" : ""}${dragOver === index ? " dragover" : ""}`}
                      aria-pressed={isSelected}
                      aria-label={label + action}
                      draggable={note !== undefined}
                      onClick={() => choose(index)}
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
    </figure>
  );
}
