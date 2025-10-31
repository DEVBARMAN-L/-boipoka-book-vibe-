import React, { Suspense, useEffect, useState } from 'react';

const Book = () => {
  const [allBook, setAllBook] = useState([]);

  useEffect(() => {
    fetch('./bookData.json') 
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setAllBook(data);
      });
  }, []);
  // const bookPromise = fetch('./bookData.json').then(res => res.json);
  return (
    <div>
      <h1 className="text-3xl text-center p-6">Books</h1>
      <Suspense fallback={<span>Loading....</span>}>
        <Book bookPromise={bookPromise}></Book>
      </Suspense>{' '}
    </div>
  );
};

export default Book;
