'use client';
import clsx from 'clsx';
import React, { useState } from 'react';
import { Upload } from 'lucide-react';

const FileUpload = (props) => {
  const [file, setFile] = useState(null);
  return (
    <div
      className={clsx(
        'flex flex-col items-center justify-center border-dashed border-2 rounded-lg',
        props?.isInvalid ? 'border-danger' : 'border-foreground-300'
      )}
    >
      <label
        htmlFor='file-upload'
        className='cursor-pointer w-full text-center p-4'
      >
        <input
          type='file'
          id='file-upload'
          className='hidden'
          {...props}
          onChange={(event) => {
            setFile(event.target.files[0]);
            props.onChange(event);
          }}
        />

        <div className='flex flex-col items-center justify-center'>
          <Upload size={40} />
          <span className='mt-2 text-sm text-gray-600'>
            <span className='text-blue-600'>Browse</span> your file to upload
          </span>
        </div>

        {file && <p className='mt-2 text-sm text-gray-600'>{file.name}</p>}
        {props?.errorMessage && (
          <p className='text-tiny text-danger mt-1'>{props?.errorMessage}</p>
        )}
      </label>
    </div>
  );
};

export default FileUpload;
