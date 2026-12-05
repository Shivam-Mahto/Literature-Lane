function PreviewSection() {
  return (
    <div className="w-full flex flex-col gap-4 border border-gray-200 rounded-xl shadow-xs p-2">
      <div>
        <h1 className="font-semibold text-xl">Customize your preview</h1>
        <p className="text-sm">
          Add a few details to help readers discover your story.
        </p>
      </div>
      <div>
        <h1 className="font-semibold">Short description</h1>
        <textarea
          className="w-full outline-none border border-gray-200 rounded-xs p-1 text-sm"
          rows={5}
          placeholder="What is your story about?"
          maxLength={250}
        ></textarea>
      </div>
      <div>
        <h1 className="font-semibold">Cover image</h1>
        <div>Update a cover image</div>
      </div>
    </div>
  );
}

export default PreviewSection;
