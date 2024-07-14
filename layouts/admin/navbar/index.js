'use client';
import React from 'react';
import config from './config.json';
import LogoutModal from '@/components/imdos-ui/logout-modal';
import {
  Navbar as Nav,
  NavbarBrand,
  NavbarContent,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  Button,
  Switch,
} from '@nextui-org/react';
import { useImdosUI } from '@/providers/ImdosProvider';
import { Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

const Navbar = () => {
  const { user, setSidebar, setLogout } = useImdosUI();
  const { theme, setTheme } = useTheme();

  return (
    <Nav
      maxWidth='full'
      className='fixed border-b h-[80px] border-foreground-100 bg-transparent'
      classNames={{ wrapper: 'px-3' }}
    >
      <NavbarBrand>
        <Button
          isIconOnly
          variant='flat'
          className='lg:hidden'
          onPress={() => setSidebar((prev) => !prev)}
        >
          <Menu />
        </Button>
        <h1 className='ml-3 text-xl font-bold truncate'>
          {process.env.NEXT_PUBLIC_APP_NAME}
        </h1>
      </NavbarBrand>

      <NavbarContent as='div' justify='end'>
        <Dropdown placement='bottom-end'>
          <DropdownTrigger>
            <Avatar
              isBordered
              as='button'
              className='transition-transform'
              name={user?.name}
              size='sm'
              src='https://i.pravatar.cc/150?u=a042581f4e29026704d'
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
