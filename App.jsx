
import React from 'react';
import axios from 'axios';

const App = () => {
  const [userdata, setUserdata] = React.useState([]);
  const [index, setIndex] = React.useState(1);

  const getData = async () => {
    try {
      const res = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=10`
      );

      setUserdata(res.data);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  React.useEffect(() => {
    getData();
  }, [index]);

  let printUserdata = (
    <h3 className="text-center text-2xl text-gray-500">
      No data
    </h3>
  );

  if (userdata.length > 0) {
    printUserdata = userdata.map((user) => (
      <div
        key={user.id}
        className="bg-gray-800 p-4 rounded-lg shadow-lg w-64"
      >
        <img
          src={user.download_url}
          alt={user.author}
          className="w-full h-48 object-cover rounded-lg"
        />
        <h3 className="mt-2 text-center">{user.author}</h3>
      </div>
    ));
  }

  return (
    <div className="bg-black min-h-screen text-white p-4">

      <div className="flex flex-wrap gap-4 justify-center">
        {printUserdata}
      </div>

      <div className="flex justify-center gap-4 mt-6 items-center p-4">

        <button
          onClick={() => setIndex(index - 1)}
        
          className="bg-amber-500 hover:bg-blue-700 disabled:opacity-40 text-white font-bold py-2 px-4 rounded active:scale-95"
        >
          Previous
        </button>

        <h2>Page: {index}</h2>

        <button
          onClick={() => setIndex(index + 1)}
          className="bg-amber-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded active:scale-95"
        >
          Next
        </button>

      </div>
    </div>
  );
};

export default App;
