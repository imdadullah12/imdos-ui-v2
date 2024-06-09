'use client';
import imdos from '@/lib/imdos';
import React, { useEffect, useState } from 'react';

const Index = () => {
  const [data, setData] = useState(null);

  const getData = async () => {
    const data = await imdos.request('SELECT * FROM users', [], true);
    console.log(data);
  };

  useEffect(() => {
    getData();
  }, []);

  return <div>Index</div>;
};

export default Index;
