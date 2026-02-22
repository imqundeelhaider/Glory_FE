import React, { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import "./style.css";

const DropzoneUploader = ({ fieldName, formData, setFormData }) => {
  const [isFilesSelected, setIsFilesSelected] = useState(false);

  useEffect(() => {
    setIsFilesSelected(formData[fieldName]?.length > 0);
  }, [formData, fieldName]);

  const onDrop = (acceptedFiles) => {
    const filesWithPreview = acceptedFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: [...(prevData[fieldName] || []), ...filesWithPreview],
    }));
  };

  const handleRemoveImage = (index) => {
    setFormData((prevData) => {
      const updatedFiles = [...prevData[fieldName]];
      updatedFiles.splice(index, 1);
      return { ...prevData, [fieldName]: updatedFiles };
    });
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept: "image/*",
    multiple: true,
    onDrop,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className="dropzone dropzone-placeholder rounded-3 cursor-pointer hover-effect"
      >
        <input {...getInputProps()} />
        <div className="">
          <p className="text-muted m-0">
            <strong>Click to upload</strong> or drag & drop
          </p>
          <small className="text-muted">Only image files are accepted</small>
        </div>
      </div>

      {/* Display the selected images below the dropzone */}
      {isFilesSelected && (
        <div className="selected-images-container p-3 mt-3">
          {/* <p className="text-muted">Selected Images:</p> */}
          <div className="d-flex flex-wrap gap-3">
            {formData[fieldName]?.map((file, idx) => (
              <div key={file.preview} className="image-container">
                <div className="image-wrapper">
                  <img
                    src={file.preview}
                    alt="preview"
                    className="img-thumbnail"
                    onLoad={() => URL.revokeObjectURL(file.preview)} // Cleanup
                  />
                  <button
                    type="button"
                    className="btn-remove-image"
                    onClick={() => handleRemoveImage(idx)}
                  >
                    &times;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DropzoneUploader;
