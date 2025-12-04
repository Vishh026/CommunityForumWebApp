import { useState } from "react";

/**
 * TagInput - simple tag input component
 * props:
 *  - tags (array)
 *  - setTags (fn)
 */
const TagInput = ({ tags, setTags, placeholder = "Add a tag and press Enter" }) => {
  const [value, setValue] = useState("");

  const addTag = (t) => {
    const tag = t.trim().replace(/\s+/g, "-").toLowerCase();
    if (!tag || tags.includes(tag)) return;
    setTags([...tags, tag]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(value);
      setValue("");
    } else if (e.key === "Backspace" && !value) {
      // remove last
      setTags(tags.slice(0, -1));
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map((t) => (
          <div
            key={t}
            className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-[#eef0ff] text-[#4b57db] text-xs"
          >
            <span>#{t}</span>
            <button
              onClick={() => setTags(tags.filter((x) => x !== t))}
              className="text-xs ml-1 text-gray-500 hover:text-gray-700"
              aria-label={`remove ${t}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-[#5869EE] outline-none"
      />
      <p className="text-xs text-gray-400 mt-1">Press Enter to add tag. Tags are lowercase and hyphenated.</p>
    </div>
  );
};

export default TagInput;
