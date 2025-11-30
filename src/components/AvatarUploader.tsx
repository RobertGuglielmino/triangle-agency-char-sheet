import { useRef } from "react";
import { useCharacter } from "../store/store";

export default function AvatarUploader() {
  const state = useCharacter();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      // Pass the File object directly to setImage
      state.setImage(file);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        <button
          onClick={handleAvatarClick}
          className="relative w-full rounded-lg overflow-hidden border-4 
             hover:border-blue-500 transition-all duration-200 cursor-pointer"
          aria-label="Upload avatar"
        >
          {state.character.name === "crolf" ? (
            <img
              src={"/crolf.png"}
              alt="Avatar"
              className="w-full h-full object-fit"
            />
          )
          : state.character.image ?  (
            <img
              src={state.character.image}
              alt="Avatar"
              className="w-full h-full object-fit"
            />
          )
          : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 text-sm font-medium text-center px-2 transition-colors">
                Upload Image
              </span>
            </div>
          )}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
