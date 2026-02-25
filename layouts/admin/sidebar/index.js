'use client';
import clsx from 'clsx';
import React from 'react';
import Link from 'next/link';
import config from './config.json';

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from '@nextui-org/react';

import { ChevronRight, icons, Menu } from 'lucide-react';
import { useImdosUI } from '@/providers/ImdosProvider';
import { ScrollShadow } from '@nextui-org/react';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
  const { sidebar, setSidebar } = useImdosUI();
  const pathname = usePathname();

  return (
    <>
      <Button
        isIconOnly
        variant='flat'
        className='lg:hidden fixed z-[99] left-3 top-5'
        onPress={() => setSidebar((prev) => !prev)}
      >
        <Menu />
      </Button>
      <div
        className={clsx(
          'fixed backdrop-blur-md bg-white/50 dark:bg-black/50 transition-all duration-200 z-[50] lg:left-0 border-r border-foreground-100',
          sidebar ? 'left-0' : 'left-[-300px]'
        )}
      >
        <div className='h-[80px] border-b border-foreground-100 flex flex-col justify-center items-center'>
          <h1 className='ml-3 text-xl font-bold truncate text-primary'>
            {process.env.NEXT_PUBLIC_APP_NAME}
          </h1>
        </div>
        <ScrollShadow className='w-[300px] h-[calc(100vh-80px)] overflow-y-scroll no-scrollbar px-3 pt-1 pb-[10px] lg:pb-3'>
          {config?.map((item, index) => {
            const isPathInSubitems = (subitems) => {
              return (
                subitems && subitems.some((subitem) => subitem.url === pathname)
              );
            };

            return (
              <div className='parent' key={index}>
                <p className='text-sm text-foreground-400 my-2'>{item.title}</p>
                {item.items.map((item, index) => {
                  const Icon = icons[item.icon];
                  if (item.subitems) {
                    return (
                      <Dropdown backdrop='blur' key={index}>
                        <DropdownTrigger>
                          <Button
                            variant={
                              isPathInSubitems(item.subitems) ? 'flat' : 'light'
                            }
                            color={
                              isPathInSubitems(item.subitems)
                                ? 'primary'
                                : 'default'
                            }
                            className='w-full justify-start rounded-md'
                            startContent={<Icon size={20} />}
                            endContent={
                              item?.subitems && (
                                <ChevronRight size={20} className='ml-auto' />
                              )
                            }
                          >
                            {item.label}
                          </Button>
                        </DropdownTrigger>
                        <DropdownMenu
                          aria-label='Dynamic Actions'
                          items={item?.subitems}
                        >
                          {(item) => (
                            <DropdownItem
                              as={Link}
                              href={item?.url}
                              key={item.label}
                              color={'default'}
                              onPress={() => setSidebar((prev) => !prev)}
                            >
                              {item.label}
                            </DropdownItem>
                          )}
                        </DropdownMenu>
                      </Dropdown>
                    );
                  } else {
                    return (
                      <Dropdown backdrop='blur' key={index}>
                        <Button
                          as={Link}
                          href={item?.url}
                          onPress={() => setSidebar((prev) => !prev)}
                          variant={item?.url == pathname ? 'flat' : 'light'}
                          color={item?.url == pathname ? 'primary' : 'default'}
                          className={'w-full justify-start rounded-md'}
                          startContent={<Icon size={20} />}
                        >
                          {item?.label}
                        </Button>
                      </Dropdown>
                    );
                  }
                })}
              </div>
            );
          })}
        </ScrollShadow>
      </div>
    </>
  );
};

export default Sidebar;
