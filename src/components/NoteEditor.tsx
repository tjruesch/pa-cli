import React, { useState, useCallback } from 'react';
import { Box, Text, useInput } from 'ink';

type Mode = 'normal' | 'insert';

interface NoteEditorProps {
  initialContent: string;
  onChange: (content: string) => void;
  onExit: () => void;
  isActive?: boolean;
}

export function NoteEditor({ initialContent, onChange, onExit, isActive = true }: NoteEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [mode, setMode] = useState<Mode>('normal');
  const [cursorLine, setCursorLine] = useState(0);
  const [cursorCol, setCursorCol] = useState(0);

  const lines = content.split('\n');
  const currentLine = lines[cursorLine] ?? '';

  const updateContent = useCallback((newLines: string[]) => {
    const newContent = newLines.join('\n');
    setContent(newContent);
    onChange(newContent);
  }, [onChange]);

  const clampCursor = useCallback((line: number, col: number, newLines?: string[]) => {
    const targetLines = newLines ?? lines;
    const maxLine = Math.max(0, targetLines.length - 1);
    const clampedLine = Math.max(0, Math.min(line, maxLine));
    const lineContent = targetLines[clampedLine] ?? '';
    const maxCol = mode === 'insert' ? lineContent.length : Math.max(0, lineContent.length - 1);
    const clampedCol = Math.max(0, Math.min(col, maxCol));
    return { line: clampedLine, col: clampedCol };
  }, [lines, mode]);

  useInput((input, key) => {
    if (!isActive) return;

    if (mode === 'normal') {
      // Normal mode controls
      if (input === 'i') {
        setMode('insert');
      } else if (input === 'a') {
        // Append after cursor
        setMode('insert');
        const { col } = clampCursor(cursorLine, cursorCol + 1);
        setCursorCol(col);
      } else if (input === 'A') {
        // Append at end of line
        setMode('insert');
        setCursorCol(currentLine.length);
      } else if (input === 'I') {
        // Insert at beginning of line (first non-whitespace)
        setMode('insert');
        const firstNonSpace = currentLine.search(/\S/);
        setCursorCol(firstNonSpace >= 0 ? firstNonSpace : 0);
      } else if (input === 'o') {
        // Open line below
        const newLines = [...lines];
        newLines.splice(cursorLine + 1, 0, '');
        updateContent(newLines);
        setCursorLine(cursorLine + 1);
        setCursorCol(0);
        setMode('insert');
      } else if (input === 'O') {
        // Open line above
        const newLines = [...lines];
        newLines.splice(cursorLine, 0, '');
        updateContent(newLines);
        setCursorCol(0);
        setMode('insert');
      } else if (key.upArrow || input === 'k') {
        const { line, col } = clampCursor(cursorLine - 1, cursorCol);
        setCursorLine(line);
        setCursorCol(col);
      } else if (key.downArrow || input === 'j') {
        const { line, col } = clampCursor(cursorLine + 1, cursorCol);
        setCursorLine(line);
        setCursorCol(col);
      } else if (key.leftArrow || input === 'h') {
        const { col } = clampCursor(cursorLine, cursorCol - 1);
        setCursorCol(col);
      } else if (key.rightArrow || input === 'l') {
        const { col } = clampCursor(cursorLine, cursorCol + 1);
        setCursorCol(col);
      } else if (input === '0') {
        setCursorCol(0);
      } else if (input === '$') {
        setCursorCol(Math.max(0, currentLine.length - 1));
      } else if (input === 'g') {
        // Go to beginning (gg would need state, just use g for now)
        setCursorLine(0);
        setCursorCol(0);
      } else if (input === 'G') {
        // Go to end
        const lastLine = lines.length - 1;
        setCursorLine(lastLine);
        setCursorCol(0);
      } else if (input === 'x') {
        // Delete character under cursor
        if (currentLine.length > 0) {
          const newLine = currentLine.slice(0, cursorCol) + currentLine.slice(cursorCol + 1);
          const newLines = [...lines];
          newLines[cursorLine] = newLine;
          updateContent(newLines);
          const { col } = clampCursor(cursorLine, cursorCol, newLines);
          setCursorCol(col);
        }
      } else if (input === 'd' && key.ctrl) {
        // Delete line (dd would need state, use ctrl+d)
        if (lines.length > 1) {
          const newLines = lines.filter((_, i) => i !== cursorLine);
          updateContent(newLines);
          const { line, col } = clampCursor(cursorLine, cursorCol, newLines);
          setCursorLine(line);
          setCursorCol(col);
        } else {
          // Clear the only line
          updateContent(['']);
          setCursorCol(0);
        }
      } else if (input === 'q' || key.escape) {
        onExit();
      }
    } else {
      // Insert mode controls
      if (key.escape) {
        setMode('normal');
        // Move cursor back one position (vim behavior)
        const { col } = clampCursor(cursorLine, cursorCol - 1);
        setCursorCol(col);
      } else if (key.backspace || key.delete) {
        if (cursorCol > 0) {
          // Delete character before cursor
          const newLine = currentLine.slice(0, cursorCol - 1) + currentLine.slice(cursorCol);
          const newLines = [...lines];
          newLines[cursorLine] = newLine;
          updateContent(newLines);
          setCursorCol(cursorCol - 1);
        } else if (cursorLine > 0) {
          // Join with previous line
          const prevLine = lines[cursorLine - 1] ?? '';
          const newCol = prevLine.length;
          const newLines = [...lines];
          newLines[cursorLine - 1] = prevLine + currentLine;
          newLines.splice(cursorLine, 1);
          updateContent(newLines);
          setCursorLine(cursorLine - 1);
          setCursorCol(newCol);
        }
      } else if (key.return) {
        // Split line
        const before = currentLine.slice(0, cursorCol);
        const after = currentLine.slice(cursorCol);
        const newLines = [...lines];
        newLines[cursorLine] = before;
        newLines.splice(cursorLine + 1, 0, after);
        updateContent(newLines);
        setCursorLine(cursorLine + 1);
        setCursorCol(0);
      } else if (key.upArrow) {
        const { line, col } = clampCursor(cursorLine - 1, cursorCol);
        setCursorLine(line);
        setCursorCol(col);
      } else if (key.downArrow) {
        const { line, col } = clampCursor(cursorLine + 1, cursorCol);
        setCursorLine(line);
        setCursorCol(col);
      } else if (key.leftArrow) {
        if (cursorCol > 0) {
          setCursorCol(cursorCol - 1);
        }
      } else if (key.rightArrow) {
        if (cursorCol < currentLine.length) {
          setCursorCol(cursorCol + 1);
        }
      } else if (!key.ctrl && !key.meta && input) {
        // Insert character
        const newLine = currentLine.slice(0, cursorCol) + input + currentLine.slice(cursorCol);
        const newLines = [...lines];
        newLines[cursorLine] = newLine;
        updateContent(newLines);
        setCursorCol(cursorCol + input.length);
      }
    }
  }, { isActive });

  // Determine visible window of lines (show context around cursor)
  const maxVisibleLines = 20;
  let startLine = 0;
  let endLine = lines.length;

  if (lines.length > maxVisibleLines) {
    const padding = Math.floor(maxVisibleLines / 2);
    startLine = Math.max(0, cursorLine - padding);
    endLine = Math.min(lines.length, startLine + maxVisibleLines);
    if (endLine === lines.length) {
      startLine = Math.max(0, endLine - maxVisibleLines);
    }
  }

  const visibleLines = lines.slice(startLine, endLine);

  return (
    <Box flexDirection="column">
      <Box borderStyle="single" borderColor={mode === 'insert' ? 'green' : 'cyan'} flexDirection="column" paddingX={1}>
        {visibleLines.map((line, idx) => {
          const actualLineNum = startLine + idx;
          const isCurrentLine = actualLineNum === cursorLine;
          const lineNum = String(actualLineNum + 1).padStart(3, ' ');

          if (isCurrentLine) {
            // Render line with cursor
            const before = line.slice(0, cursorCol);
            const cursorChar = line[cursorCol] ?? ' ';
            const after = line.slice(cursorCol + 1);

            return (
              <Box key={actualLineNum}>
                <Text dimColor>{lineNum} </Text>
                <Text>{before}</Text>
                <Text inverse>{cursorChar}</Text>
                <Text>{after}</Text>
              </Box>
            );
          }

          return (
            <Box key={actualLineNum}>
              <Text dimColor>{lineNum} </Text>
              <Text>{line}</Text>
            </Box>
          );
        })}
      </Box>
      <Box marginTop={1} gap={2}>
        <Text color={mode === 'insert' ? 'green' : 'cyan'} bold>
          -- {mode.toUpperCase()} --
        </Text>
        <Text dimColor>
          {mode === 'normal'
            ? 'i=insert a=append o=newline x=delete q=exit'
            : 'Esc=normal mode'}
        </Text>
      </Box>
      <Box gap={2}>
        <Text dimColor>Line {cursorLine + 1}/{lines.length}</Text>
        <Text dimColor>Col {cursorCol + 1}</Text>
      </Box>
    </Box>
  );
}
