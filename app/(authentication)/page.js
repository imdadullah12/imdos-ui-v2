import Image from 'next/image';
import Login from './components/Login';
import config from './config.json';

export default function Home() {
  return (
    <>
      <div className='container relative h-[100vh] flex-col items-center justify-center grid md:grid lg:max-w-none lg:grid-cols-2 lg:px-0'>
        <div className='relative h-full hidden flex-col bg-muted p-10 text-white dark:border-r dark:border-r-zinc-700 lg:flex'>
          <div className='absolute inset-0 bg-zinc-900' />
          <div className='relative z-20 items-center font-medium'>
            <h1 className='text-3xl font-semibold'>
              {process.env.NEXT_PUBLIC_APP_NAME}
            </h1>
            <p className='text-[14px]'>{config?.slogan}</p>
          </div>
          <div className='relative mt-auto'>
            <Image
              src='/imdos/enc.svg'
              alt='Developer'
              width={1000}
              height={1000}
              className='h-[300px] w-[300px] object-contain'
            />
          </div>
          <div className='relative z-20 mt-auto'>
            <blockquote className='space-y-1'>
              <p className='text-xl'>{config.page_label}</p>
              <footer className='text-tiny'>
                {'Developed with '}
                <a
                  href='https://imdos.in'
                  target='_blank'
                  className='font-bold'
                >
                  IMDOS UI
                </a>
              </footer>
            </blockquote>
          </div>
        </div>
        <div className='lg:p-8 grid-bg'>
          <div className='mx-auto flex w-full flex-col justify-center space-y-6 md:w-[350px]'>
            <div className='px-4 sm:px-6 md:px-0'>
              <Image
                src={config.logo_path}
                alt='Innovation'
                width={500}
                height={500}
                className='h-[100px] w-[100px] m-auto object-contain md:hidden'
              />
              <h1 className='text-2xl font-semibold text-center tracking-tight mb-1'>
                Login to your account
              </h1>
              <p className='text-sm text-center text-muted-foreground mb-3'>
                Enter your credentials to login to your dashboard
              </p>
              <Login />
            </div>
            <p className='text-center text-sm text-muted-foreground'>
              By clicking on login, you agree to our <br />
              <a
                href={config?.links?.terms_conditions}
                target='_blank'
                className='underline underline-offset-4 hover:text-primary'
              >
                {'Terms of Service '}
              </a>
              {' and '}
              <a
                href={config?.links?.privacy_policy}
                target='_blank'
                className='underline underline-offset-4 hover:text-primary'
              >
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
