
import React, { useRef, useState } from 'react';



export default function LogoUpload({ onUpload, currentLogo }) {

  const fileInputRef = useRef(null);

  const [preview, setPreview] = useState(currentLogo || null);



  const handleFileSelect = (e) => {

    const file = e.target.files?.[0];

    if (file) {

      const reader = new FileReader();

      reader.onload = (event) => {

        const base64 = event.target?.result;

        setPreview(base64);

        onUpload(base64);

      };

      reader.readAsDataURL(file);

    }

  };



  return (

    <div className="bg-white rounded-lg shadow-md p-6">

      <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Logo</h3>



      {/* Logo Preview */}

      <div className="mb-4 p-4 bg-gray-100 rounded-lg flex items-center justify-center min-h-40">

        {preview ? (

          <img src={preview} alt="Company Logo" className="max-h-40 max-w-full object-contain" />

        ) : (

          <div className="text-center text-gray-500">

            <p className="text-sm">No logo uploaded</p>

          </div>

        )}

      </div>



      {/* Upload Button */}

      <input

        ref={fileInputRef}

        type="file"

        accept="image/*"

        onChange={handleFileSelect}

        className="hidden"

      />



      <button

        onClick={() => fileInputRef.current?.click()}

        className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"

      >

        Upload Logo

      </button>

    </div>

  );

}
