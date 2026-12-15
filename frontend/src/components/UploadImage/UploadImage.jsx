import { useRef, useState } from "react";
import { UploadCloud, X, ImageIcon } from "lucide-react";

const LABELS = { ultrasound: "Ultrasound", embryo: "Embryo", semen: "Semen" };

export default function UploadImage({
  imageType, onImageTypeChange, file, onFileChange,
  allowedTypes = ["ultrasound", "embryo", "semen"],
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files) => {
    if (files && files[0]) onFileChange(files[0]);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-ink-soft mb-1">Image type</label>
      <select
        value={imageType}
        onChange={(e) => onImageTypeChange(e.target.value)}
        className="w-full sm:w-60 rounded border border-line px-3 py-2 text-sm bg-surface mb-3 focus:outline-none focus:ring-2 focus:ring-deep/40 focus:border-deep"
      >
        {allowedTypes.map((t) => (
          <option key={t} value={t}>{LABELS[t]}</option>
        ))}
      </select>

      {!file ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
            dragging ? "border-deep bg-deep-tint" : "border-line bg-surface hover:border-deep/40"
          }`}
        >
          <UploadCloud className="mx-auto text-deep mb-2" size={28} />
          <p className="text-sm text-ink">Drag & drop an image, or click to browse</p>
          <p className="text-xs text-ink-soft mt-1">JPG, PNG, or BMP</p>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-line bg-surface p-4">
          <div className="flex items-center gap-3">
            <ImageIcon size={20} className="text-deep" />
            <div>
              <p className="text-sm text-ink font-medium">{file.name}</p>
              <p className="text-xs text-ink-soft">{(file.size / 1024).toFixed(0)} KB</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onFileChange(null)}
            className="text-ink-soft hover:text-coral-dark"
            aria-label="Remove image"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
