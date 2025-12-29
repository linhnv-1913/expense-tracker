"use client";

import { useState } from "react";

interface EmojiPickerProps {
  value: string;
  onChange: (emoji: string) => void;
}

const COMMON_EMOJIS = [
  "🍔",
  "☕",
  "🚗",
  "🏠",
  "💊",
  "🎮",
  "📱",
  "👕",
  "✈️",
  "🎬",
  "📚",
  "🏋️",
  "🎁",
  "💰",
  "💼",
  "📊",
  "🎓",
  "🏥",
  "🛒",
  "⚡",
  "💳",
  "🏦",
  "🎯",
  "🐶",
  "🐱",
  "🌸",
  "🎨",
  "🎵",
  "⚽",
  "🍕",
  "🍜",
  "🥗",
];

export function EmojiPicker({ value, onChange }: EmojiPickerProps) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setShowPicker(!showPicker)}
        className="w-full px-4 py-3 text-4xl border rounded-lg hover:bg-gray-50 flex items-center justify-center"
      >
        {value || "😀"}
      </button>

      {showPicker && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowPicker(false)}
          />
          <div className="absolute z-50 mt-2 w-full max-w-sm bg-white rounded-lg shadow-xl border p-4">
            <div className="grid grid-cols-8 gap-2">
              {COMMON_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => {
                    onChange(emoji);
                    setShowPicker(false);
                  }}
                  className={`text-3xl p-2 rounded hover:bg-gray-100 transition-colors ${
                    value === emoji ? "bg-blue-100" : ""
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
