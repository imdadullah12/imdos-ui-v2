'use client';
import React from 'react';
import config from './config.json';
import LogoutModal from '@/components/imdos-ui/logout-modal';
import {
  Navbar as Nav,
  NavbarContent,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  Switch,
} from '@nextui-org/react';
import { useImdosUI } from '@/providers/ImdosProvider';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

const Navbar = () => {
  const { user, setLogout } = useImdosUI();
  const { theme, setTheme } = useTheme();

  return (
    <Nav
      maxWidth='full'
      className='fixed border-b h-[80px] border-foreground-100 bg-white/50 dark:bg-black/50'
      classNames={{ wrapper: 'px-3' }}
    >
      <NavbarContent as='div' justify='end'>
        <Dropdown placement='bottom-end'>
          <DropdownTrigger>
            <Avatar
              isBordered
              as='button'
              color='primary'
              className='transition-transform'
              name={user?.name}
              size='sm'
            />
          </DropdownTrigger>
          <DropdownMenu aria-label='Profile' variant='flat'>
            <DropdownItem
              textValue='Profile'
              key='profile'
              className='h-14 gap-2'
            >
              <p className='font-semibold'>{user?.name}</p>
              <p className='text-[12px]'>{user?.role}</p>
            </DropdownItem>
            {config?.map((item, index) => {
              return (
                <DropdownItem key={index} href={item?.link ?? '#'}>
                  {item?.label}
                </DropdownItem>
              );
            })}
            <DropdownItem
              isReadOnly
              key='dark-mode'
              endContent={
                <Switch
                  defaultSelected={theme == 'dark'}
                  size='sm'
                  color='primary'
                  startContent={<Sun color='#000' />}
                  endContent={<Moon />}
                  onValueChange={() =>
                    setTheme(theme == 'dark' ? 'light' : 'dark')
                  }
                />
              }
            >
              Dark Mode
            </DropdownItem>
            <DropdownItem
              key='logout'
              color='danger'
              onPress={() => setLogout((prev) => !prev)}
            >
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
      <LogoutModal />
    </Nav>
  );
};

export default Navbar;
