'use client';
import clsx from 'clsx';
import Link from 'next/link';
import React from 'react';
import { Upload } from 'lucide-react';

const FileUpload = (props) => {
  const [file, setFile] = React.useState(null);

  React.useEffect(() => {
    props.defaultValue &&
      props.setValue(props.name, props.defaultValue, { shouldValidate: true });
  }, []);

  return (
    <React.Fragment>
      <label
        htmlFor={props.name}
        className={clsx(
          'cursor-pointer w-full text-[12px]',
          props?.isInvalid ? 'text-danger' : 'text-foreground-500'
        )}
      >
        {props?.label}
      </label>
      <div
        className={clsx(
          'flex flex-col items-center justify-center border-dashed border-2 rounded-lg',
          props?.isInvalid ? 'border-danger' : 'border-foreground-300'
        )}
      >
        <label
          htmlFor={props.name}
          className='cursor-pointer w-full text-center p-4'
        >
          <input
            type='file'
            id={props.name}
            name={props.name}
            className='hidden'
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

          {file && <p className='mt-1 text-tiny text-gray-600'>{file.name}</p>}
          {props?.errorMessage && (
            <p className='text-tiny text-danger mt-1'>{props?.errorMessage}</p>
          )}
        </label>
      </div>
      {props?.defaultValue && (
        <Link
          target='_blank'
          className='ml-auto'
          href={process.env.NEXT_PUBLIC_FILE_PATH + props?.defaultValue}
        >
          <p className='text-tiny float-end ml-auto'>View the current file</p>
        </Link>
      )}
    </React.Fragment>
  );
};

export default FileUpload;
