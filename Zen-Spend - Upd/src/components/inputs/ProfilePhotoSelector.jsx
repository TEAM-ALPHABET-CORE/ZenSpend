import React, {useRef, useState} from 'react'
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu';

const ProfilePhotoSelector = ({image, setImage}) => {
    const inputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState("");

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const preview = URL.createObjectURL(file);
            setPreviewUrl(preview);
        }
    };

    const handleRemoveImage = () => {
        setImage("");
        setPreviewUrl("");
    };

    const onChooseFile = () => {
        
            inputRef.current.click();
        };
  return (
    <div className='flex justify-center mb-6'>
        <input
            type="file"
            accept="image/*"
            ref={inputRef}
            onChange={handleFileChange}
            className="hidden"
            />
        
        {!image ? (
            <div className="relative w-20 h-20 rounded-full bg-radial from-pink-50 from-40% to-fuchsia-700 flex items-center justify-center cursor-pointer" onClick={onChooseFile}>
                <LuUser className="text-gray-500 text-3xl" />
                
            <button
                type="button"
                className='absolute -bottom-1 -right-1 w-8 h-8 flex items-center justify-center rounded-full bg-purple-500 text-white shadow-md hover:bg-purple-600'
                onClick={onChooseFile}
            >
                <LuUpload/>
            </button>
        </div>
        ) : (
            <div className="relative w-20 h-20 rounded-full">
                <img
                    src={previewUrl || URL.createObjectURL(image)}
                    alt="Profile Photo"
                    className='w-full h-full rounded-full object-cover'
                />
                <button
                    type="button"
                    className='w-8 h-8 flex items-center justify-center rounded-full bg-red-500 text-white shadow-md hover:bg-red-600 absolute -bottom-1 -right-1'
                    onClick={handleRemoveImage}
                >
                    <LuTrash className="text-lg" />
                </button>
            </div>
        )
                }
    </div>
  )
}

export default ProfilePhotoSelector