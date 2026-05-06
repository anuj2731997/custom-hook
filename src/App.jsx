
import { useCounter } from "./hooks/counter";
import { useDocumentTitle} from "./hooks/documentTittle";
import {   useState } from "react";
import { useFetchAPI } from "./hooks/fetchAPI";
import {useLocalStorage} from "./hooks/localStorage"
import {useDebounce} from "./hooks/debounce"


import './App.css'

function App() {


const { count, increment, decrement, reset } = useCounter(0);
const [title, setTitle] = useState();
const [docTitle, setDocTitle] = useState("My App");
// fetch('https://jsonplaceholder.typicode.com/todos')
//       .then(response => response.json())
//       .then(json => console.log(json))

const [url, setUrl] = useState("");
const [fetchedUrl, setFetchedUrl] = useState('https://jsonplaceholder.typicode.com/todos');
// const [fetchedUrl, setFetchedUrl] = useState();


useDocumentTitle(docTitle);


const [key, setKey] = useState("");
const [localInput, setLocalInput] = useState("");
const [storedValue, setValue, getValues] = useLocalStorage(key,localInput);

const handleLocalInput = (e) => {
    e.preventDefault();
    if(!key){
        alert("Please enter a key");
        return;
    }
    if(!localInput){
        alert("Please enter a value to store");
        return;
    }
    setValue(localInput);
    
    setKey("");
    setLocalInput("");
 
  };

  
  const changeTitle = () => {
    if(!title){
        alert("Please enter a title");
        return;
    }
    setDocTitle(title);
   
    setTitle("");
    
  };


  const respons = useFetchAPI(fetchedUrl);

  // console.log(respons);

  const handleURL = () => {
    // setData(null);
    if(!url){
        alert("Please enter a url");
        return;
    }

     
    setFetchedUrl(url);
    // setData(respons.data);
    setUrl("");
  }


  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 700);


  return (
    <>
    <nav className="bg-gray-800 p-4 text-white text-center font-bold text-2xl">
      Custom Hooks Demo
    </nav>
    <div className='container py-4 mx-auto max-w-7xl'>
      <div className="text-center mb-4 bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-4">Counter: {count}</h1>
        <div className="flex justify-between max-w-sm mx-auto">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2"
            onClick={increment}
          >
            Increment
          </button>
          <button
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded mr-2"
            onClick={decrement}
          >
            Decrement
          </button>
          <button
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg mt-4">
        <h2 className="text-xl font-semibold mb-2">Document Title</h2>
        <p className="text-gray-700 font-bold">Current title: <span className="text-blue-500">{docTitle}</span></p>
        <input
          type="text"
          className="border border-gray-300 rounded px-3 py-2 m-2 w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter new document title"
        />
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2"
          onClick={changeTitle}
        >
          change title
        </button>
        </div>

        <div className=" mt-6 text-gray-500 bg-white p-6 rounded-lg shadow-lg">

      <input 
      className="border border-gray-300 rounded px-3 py-2 m-2 w-full"
      type="text"
       value={url}
       onChange={(e) => setUrl(e.target.value)} 
       placeholder="Enter url" />
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleURL}>Fetch Data</button>
      
      {respons.loading ? (<p className="text-gray-500 text-xl">Loading...</p>):respons.error? (<p className="text-gray-500 text-xl"> Error: <span className="font-bold text-red-500"> {respons.error.message}</span></p>):respons.data? (<div className="mt-4 text-left">
          <h3 className="text-lg font-semibold mb-2">Fetched Data:</h3>
          <div className="bg-gray-100 p-4 rounded flex flex-col max-h-96 overflow-y-auto ">
            {respons.data.map((item) => (
              <div key={item.id} className="mb-2">
               <pre>{JSON.stringify(item, null, 2)}</pre>
              </div>
            ))}
          </div>
        </div>):null}
     
        </div>

        <div className="mt-6 text-gray-500 bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
      <h2 className="text-xl font-semibold mb-2">Local Storage Demo</h2>

            <form onSubmit={handleLocalInput} className="flex flex-col max-w-md items-center">
              <input
               type="text" 
               value={key} 
               className="border border-gray-300 rounded px-3 py-2 m-2 w-full"
               placeholder="Enter key" 
               onChange={(e)=>{
                setKey(e.target.value)
              }} />
              <input
              type='text'
              value={localInput}
              className="border border-gray-300 rounded px-3 py-2 m-2 w-full"
              onChange={(e)=>{
                setLocalInput(e.target.value)
              }}
              placeholder="Enter value to store in local storage"
              />
             <button
             type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold  py-2 px-4 rounded m-2"

             >Store</button>
            </form>

              <div className="mt-4 w-full max-w-md">
                {getValues().map((item)=>(
                    <div key={item.key} className="border-b border-gray-300 py-2">
                        <span className="font-bold text-gray-700">Key: </span> {item.key}<span className="text-gray-600 ml-2 font-bold">Value: </span>{String(item.value)}
                    </div>
                ))}
              </div>
        </div>

                <div className="mt-6 text-gray-500 bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
                <h1 className="text-xl font-semibold mb-2">Debounce Demo</h1>
                <input
                  type="text"
                  className="border border-gray-300 rounded px-3 py-2 m-2 w-full max-w-md"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search..."
                />
                <p className="text-gray-700 font-bold">Debounced search term: {debouncedSearchTerm}</p>
                </div>
    </div>
    </>
  )}

export default App
