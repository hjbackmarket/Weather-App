import React from 'react';
import Display from './Display';

function Search(props) {
  // destructing props
  var change = props.change;
  var click = props.click;
  var info = props.info;
  var loading = props.loading;
  var msg = props.msg;

  function handleKey(e) {
      if (e.key == 'Enter') {
          if (loading == false) {
              click();
          }
      }
  }

  return (
    <div className="flex flex-col items-center w-full gap-4 pt-4 z-20 px-4">
      
      <div className="flex w-full max-w-[350px] gap-2">
        <input 
          type="text" 
          placeholder="City name..."
          onChange={(e) => change(e.target.value)}
          onKeyDown={handleKey}
          disabled={loading}
          className="flex-1 h-12 px-4 bg-white rounded-lg border-2 border-gray-400 text-black outline-none"
        />
        <button 
          onClick={click}
          disabled={loading}
          className="h-12 px-4 bg-blue-600 text-white font-bold rounded-lg"
        >
          {loading ? '...' : 'Search'}
        </button>
      </div>

      {msg != null ? (
        <div className="w-full max-w-[350px] bg-red-100 border border-red-400 rounded-lg p-2 text-center">
          <p className="text-red-700 font-bold text-sm">{msg}</p>
        </div>
      ) : null}

      <Display info={info} load={loading} />

    </div>
  );
}

export default Search;