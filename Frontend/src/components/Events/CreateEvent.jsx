import React, { useRef, useState } from "react";
import {  Image } from "lucide-react";
import TagInput from "../Post/TagInput"

const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

const CreateEvent = () => {
  const fileRef = useRef();

  // form state
  const [title, setTitle] = useState("");
  const [club, setClub] = useState(""); // you can populate from communities list
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState("");
  const [isOnline, setIsOnline] = useState(false);
  const [registrationLink, setRegistrationLink] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState([]);

  const [bannerFile, setBannerFile] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);

  const [error, setError] = useState("");

  // sample clubs (replace with your real community list)
  const sampleClubs = [
    { id: "c1", name: "Tech Innovators Club" },
    { id: "c2", name: "UI/UX Design Club" },
    { id: "c3", name: "Entrepreneurs Hub" },
  ];

  // file handling
  const onFileChange = (f) => {
    if (!f) return;
    if (!ACCEPTED_IMAGE_TYPES.includes(f.type)) {
      setError("Please upload an image (png / jpg / webp).");
      return;
    }
    setError("");
    setBannerFile(f);

    const reader = new FileReader();
    reader.onload = (e) => setBannerPreview(e.target.result);
    reader.readAsDataURL(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) onFileChange(dropped);
  };

  const handleDragOver = (e) => e.preventDefault();

  const resetBanner = () => {
    setBannerFile(null);
    setBannerPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const canCreate = () => {
    if (!title.trim()) return false;
    if (!club) return false;
    if (!date) return false;
    if (!time) return false;
    if (!location.trim()) return false;
    return true;
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!canCreate()) {
      setError("Please fill required fields: Title, Club, Date, Time, Location.");
      return;
    }
    setError("");

    const payload = {
      id: `ev_${Date.now()}`,
      title: title.trim(),
      club,
      date,
      time,
      location,
      capacity: capacity ? Number(capacity) : null,
      isOnline,
      registrationLink: registrationLink.trim() || null,
      description: description.trim(),
      tags,
      banner: bannerFile ? { name: bannerFile.name, type: bannerFile.type } : null,
      createdAt: new Date().toISOString(),
    };

    // UI-only: for now, log payload. Later push to state or backend
    console.log("EVENT PAYLOAD (UI-only):", payload);

    // UX: show quick success and navigate to events list
    alert("Event created (UI-only). Check console for payload.");
    // reset form
    setTitle("");
    setClub("");
    setDate("");
    setTime("");
    setLocation("");
    setCapacity("");
    setIsOnline(false);
    setRegistrationLink("");
    setDescription("");
    setTags([]);
    resetBanner();

    // optionally navigate to events listing
    // navigate("/events");
  };

  return (
    <div className="min-h-screen bg-[#F5F6FF] py-10 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-semibold">Create Event</h1>
              <p className="text-sm text-gray-500">Add event details to publish for your community</p>
            </div>
            <div className="text-sm text-gray-400">Step 1 of 1</div>
          </div>

          <form onSubmit={handleCreate} className="space-y-6">
            {/* TITLE + CLUB */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Event title <span className="text-red-500">*</span></label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Hackathon 2025 — Build innovative solutions"
                  className="w-full border border-gray-200 rounded-md px-3 py-2 mt-1 focus:ring-2 focus:ring-[#5869EE] outline-none"
                />
                <p className="text-xs text-gray-400 mt-1">Keep the title short and descriptive.</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Hosted by (Club) <span className="text-red-500">*</span></label>
                <select
                  value={club}
                  onChange={(e) => setClub(e.target.value)}
                  className="w-full border border-gray-200 rounded-md px-3 py-2 mt-1 outline-none"
                >
                  <option value="">Select a club</option>
                  {sampleClubs.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* DATE / TIME / LOCATION */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 ">Date <span className="text-red-500">*</span></label>
                <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="outline-[#5869EE] w-full border border-gray-200 rounded-md px-3 py-2 mt-1" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 ">Time <span className="text-red-500">*</span></label>
                <input value={time} onChange={(e) => setTime(e.target.value)} type="time" className="outline-[#5869EE] w-full border border-gray-200 rounded-md px-3 py-2 mt-1" />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Location <span className="text-red-500">*</span></label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Main Auditorium / Zoom link" className="outline-[#5869EE] w-full border border-gray-200 rounded-md px-3 py-2 mt-1" />
              </div>
            </div>

            {/* CAPACITY & ONLINE & REGISTRATION LINK */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label className="text-sm font-medium text-gray-700 ">Capacity</label>
                <input value={capacity} onChange={(e) => setCapacity(e.target.value)} type="number" min="1" placeholder="e.g. 200" className="outline-[#5869EE] w-full border border-gray-200 rounded-md px-3 py-2 mt-1" />
              </div>

              <div className="flex items-center gap-3">
                <input id="online" type="checkbox" checked={isOnline} onChange={(e) => setIsOnline(e.target.checked)} className="mt-1" />
                <label htmlFor="online" className="text-sm text-gray-700">Online event</label>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Registration link</label>
                <input value={registrationLink} onChange={(e) => setRegistrationLink(e.target.value)} placeholder="https://..." className="w-full border border-gray-200 rounded-md px-3 py-2 mt-1 outline-[#5869EE]" />
              </div>
            </div>

            {/* TAGS */}
            <div>
              <label className="text-sm font-medium text-gray-700">Tags</label>
              <TagInput tags={tags} setTags={setTags} placeholder="press Enter to add tags like hackathon, workshop" />
            </div>

            {/* BANNER UPLOAD */}
            <div>
              <label className="text-sm font-medium text-gray-700">Banner / Cover image</label>

              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="mt-2 border-dashed border-2 border-gray-200 rounded-md p-4 text-center"
              >
                {!bannerPreview ? (
                  <div className="flex flex-col items-center gap-3">
                    <Image size={36} className="text-gray-400" />
                    <p className="text-sm text-gray-500">Drag & drop an image here, or</p>

                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => fileRef.current && fileRef.current.click()} className="px-4 py-2 bg-[#5869EE] text-white rounded-md">Choose file</button>
                      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFileChange(e.target.files[0])} />
                      <p className="text-xs text-gray-400">PNG/JPG/WebP recommended (1200×400)</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <img src={bannerPreview} alt="banner preview" className="w-full max-h-56 object-cover rounded-md" />
                    <div className="flex gap-2">
                      <button type="button" onClick={() => fileRef.current && fileRef.current.click()} className="px-3 py-1 bg-white border rounded-md text-sm">Change</button>
                      <button type="button" onClick={resetBanner} className="px-3 py-1 bg-red-50 text-red-600 rounded-md text-sm ">Remove</button>
                    </div>
                  </div>
                )}
              </div>

              {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className=" text-sm font-medium text-gray-700">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={6} placeholder="Add event details, schedule, rules or notes" className="w-full border border-gray-200 rounded-md px-3 py-2 mt-1 resize-none outline-[#5869EE]" />
            </div>

            {/* CONTROLS */}
            <div className="flex items-center justify-between gap-4">
              <div className="text-sm text-gray-500">
                Save as draft or publish event to selected community.
              </div>

              <div className="flex items-center gap-3">
                <button type="button" onClick={() => {
                  // reset form quickly
                  setTitle(""); setClub(""); setDate(""); setTime(""); setLocation("");
                  setCapacity(""); setIsOnline(false); setRegistrationLink(""); setDescription("");
                  setTags([]); resetBanner(); setError("");
                }} className="px-4 py-2 border rounded-md text-sm hover:bg-gray-50">Reset</button>

                <button type="submit" disabled={!canCreate()} className={`px-5 py-2 rounded-md text-sm font-medium ${canCreate() ? "bg-[#5869EE] text-white hover:bg-[#4654d2]" : "bg-gray-200 text-gray-500 cursor-not-allowed"}`}>
                  Create Event
                </button>
              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;
