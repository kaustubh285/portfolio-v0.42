import { Alert, AlertIcon } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = {
  chronicle: chronicle;
};
const Chronicle = ({ chronicle }: Props) => {
  // console.log(chronicle);
  const { section, data, description, fallback } = chronicle;
  return (
    <div className='text-black dark:text-white border w-full rounded-lg p-4 pt-0'>
      <div className='text-lg my-3 flex flex-col items-start justify-center space-y-2 pb-2 mb-5 border-b'>
        <p className='text-lg font-semibold'>{section}</p>
        <p className='text-xs font-semibold text-zinc-400'>{description}</p>
      </div>
      {data.length === 0 && <p className='text-sm text-zinc-400'>{fallback}</p>}
      {data.map(({ url, name, img, description }, key) => (
        <div
          key={key}
          className='flex justify-between mt-2 flex-wrap break-words'>
          <div className='flex justify-between w-full'>
            {/* <Image src={""} alt={""} height={30} width={30} /> */}
            <Link
              href={url}
              className='cursor-pointer group flex justify-between flex-1 center w-full space-x-3'>
              {img && (
                <Image
                  src={img || ""}
                  alt={name}
                  width={80}
                  height={50}
                  className={`shadow-2xl dark:shadow-none object-contain rounded-md`}
                />
              )}
              <div className='flex flex-col space-y-2'>
                <p className='text-md font-semibold break-all'>{name}</p>
                <p className='text-sm  break-all'>{description}</p>
                <div className=' text-xs text-zinc-400 group-hover:text-[#16b8a5] break-all'>
                  {url}
                </div>
              </div>
            </Link>
          </div>
        </div>
      ))}
      {section === "Book Nook" && (
        <div className='text-xs pt-6'>Image source: Goodreads.com</div>
      )}
    </div>
  );
};

export default Chronicle;
