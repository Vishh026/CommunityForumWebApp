import { useState, useRef } from "react";
import { communities } from "../../data/dummy";
import TagInput from "./TagInput";
import { Image, FileText } from "lucide-react";


const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
const ACCEPTED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/ogg"];

const CreatePost = () => {
  const [tab, setTab] = useState("text"); // 'text' | 'media'
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCommunity, setSelectedCommunity] = useState("");
  const [tags, setTags] = useState([]);
  const [file, setFile] = useState(null); // File object
  const [preview, setPreview] = useState(null); // dataURL
  const [error, setError] = useState("");
  const fileRef = useRef();

  const resetFile = () => {
    setFile(null);
    setPreview(null);
    fileRef.current && (fileRef.current.value = "");
  };

  const onFileChange = (f) => {
    if (!f) return;
    const isImage = ACCEPTED_IMAGE_TYPES.includes(f.type);
    const isVideo = ACCEPTED_VIDEO_TYPES.includes(f.type);
    if (!isImage && !isVideo) {
      setError("Only images (png/jpeg/webp) or mp4/webm videos are allowed.");
      return;
    }
    setError("");
    setFile(f);

    // preview using FileReader
    const reader = new FileReader();
    reader.onload = (e) => setPreview({ type: isImage ? "image" : "video", src: e.target.result });
    reader.readAsDataURL(f);
  };

  const handleDrop = (ev) => {
    ev.preventDefault();
    const dropped = ev.dataTransfer.files?.[0];
    if (dropped) onFileChange(dropped);
  };

  const handleDragOver = (ev) => {
    ev.preventDefault();
  };

  const canPost = () => {
    if (!title.trim()) return false;
    if (!selectedCommunity) return false;
    // media tab requires file or description? we allow posting without media.
    return true;
  };

  const handlePost = () => {
    if (!canPost()) {
      setError("Please fill Title and choose a Community before posting.");
      return;
    }

    // UI-only: produce a dummy post object and console.log it
    const payload = {
      id: `temp_${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      community: selectedCommunity,
      tags,
      media: file ? { name: file.name, type: file.type } : null,
      createdAt: new Date().toISOString(),
    };

    console.log("POST PAYLOAD (UI-only)", payload);
    // reset form after "post"
    setTitle("");
    setDescription("");
    setSelectedCommunity("");
    setTags([]);
    resetFile();
    setError("");
    alert("Post created (UI-only). Check console for payload.");
  };

  return (
    <div className="max-w-3xl mx-auto my-8">
      <div className="bg-[#F5F6FB] rounded-xl border border-gray-200 shadow-sm">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#b7b9c5] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#eef0ff] flex items-center justify-center text-[#4b57db] font-semibold">
              CC
            </div>
            <div>
              <div className="text-sm font-medium">Create Post</div>
              <div className="text-xs text-gray-500">Share updates with your community</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTab("text")}
              className={`px-3 py-1 rounded-md text-sm ${tab === "text" ? "bg-[#5869EE] text-white" : "text-gray-600 hover:bg-gray-100"}`}
            >
              <FileText size={14} className="inline-block mr-2" /> Text
            </button>

            <button
              onClick={() => setTab("media")}
              className={`px-3 py-1 rounded-md text-sm ${tab === "media" ? "bg-[#5869EE] text-white" : "text-gray-600 hover:bg-gray-100"}`}
            >
              <Image size={14} className="inline-block mr-2" /> Media
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-4">
          {/* Community selector + Title */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <label className="text-xs text-gray-500 block mb-1">Community</label>
              <select
                value={selectedCommunity}
                onChange={(e) => setSelectedCommunity(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
              >
                <option value="">Select community</option>
                {communities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs text-gray-500 block mb-1">Title <span className="text-red-500">*</span></label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add a clear, descriptive title"
                className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-[#5869EE] outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">Description (optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Write more details (use Markdown for code or links)"
              className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-[#5869EE] outline-none resize-none"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">Tags</label>
            <TagInput tags={tags} setTags={setTags} placeholder="e.g. placements, exams" />
          </div>

          {/* Media uploader only shows for Media tab or optionally in text tab */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">Media</label>

            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="border-dashed border-2 border-gray-200 rounded-md p-4 text-center"
            >
              {!preview ? (
                <div className="flex flex-col items-center gap-3">
                  <p className="text-sm text-gray-500">Drag & drop an image/video here, or</p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => fileRef.current && fileRef.current.click()}
                      className="px-4 py-2 bg-[#5869EE] text-white rounded-md text-sm"
                    >
                      Choose file
                    </button>
                    <p className="text-xs text-gray-400">PNG/JPG/WebP or MP4/WebM</p>
                  </div>
                  <input
                    ref={fileRef}
                    onChange={(e) => onFileChange(e.target.files[0])}
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  {preview.type === "image" ? (
                    <img src={preview.src} alt="preview" className="max-h-64 rounded-md" />
                  ) : (
                    <video src={preview.src} controls className="max-h-64 rounded-md" />
                  )}

                  <div className="flex gap-2">
                    <button onClick={() => fileRef.current && fileRef.current.click()} className="px-3 py-1 bg-white border rounded-md text-sm">Change</button>
                    <button onClick={resetFile} className="px-3 py-1 bg-red-50 text-red-600 rounded-md text-sm">Remove</button>
                  </div>
                </div>
              )}

            </div>
            {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">You are posting as <span className="font-medium">Vaishnavi Dhavan</span></div>

            <div className="flex items-center gap-3">
              <button onClick={() => {
                // reset whole form
                setTitle(""); setDescription(""); setTags([]); setSelectedCommunity(""); resetFile(); setError("");
              }} className="px-3 py-2 border border-gray-200 rounded-md text-sm hover:bg-gray-50">
                Cancel
              </button>

              <button
                onClick={handlePost}
                disabled={!canPost()}
                className={`px-4 py-2 rounded-md text-sm font-medium ${canPost() ? "bg-[#5869EE] text-white hover:bg-[#4559ED]" : "bg-gray-200 text-gray-500 cursor-not-allowed"}`}
              >
                Post
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CreatePost;
