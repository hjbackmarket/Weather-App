import React from 'react';

function Display(props) {
  var d = props.info;
  var load = props.load;

  // manual logic for wind
  function getDir(deg) {
      // console.log(deg);
      if (deg == undefined) return "-";
      var val = Math.round(deg / 45) % 8;
      var arr = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
      return arr[val];
  }

  // giant if else for icon
  function getIcon(c) {
      if (c <= 1) {
          return '☀️';
      } else if (c <= 3) {
          return '☁️';
      } else if (c <= 48) {
          return '🌫️';
      } else if (c <= 67) {
          return '🌧️';
      } else if (c <= 77) {
          return '❄️';
      } else {
          if (c >= 95) {
              return '⛈️';
          }
          return '🌤️';
      }
  }

  if (load == true) {
    return (
      <div className="w-full max-w-[350px] min-h-[200px] bg-white/90 rounded-xl border-2 border-gray-300 flex flex-col items-center justify-center p-6 shadow-xl">
        <p>Loading data...</p>
      </div>
    );
  }

  if (d == null) {
    return (
      <div className="w-full max-w-[350px] min-h-[200px] bg-white/90 rounded-xl border-2 border-dashed border-gray-400 flex items-center justify-center shadow-lg">
        <p className="text-gray-400 font-bold text-lg">Enter a city</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[350px] bg-gradient-to-br from-blue-50 to-white rounded-xl border-2 border-gray-300 flex flex-col items-center p-4 shadow-xl">
      <div className="flex items-center gap-4 mb-2">
        <span className="text-5xl">{getIcon(d.code)}</span>
        <div className="flex flex-col">
          <h1 className="text-5xl font-bold text-gray-800">
            {Math.round(d.temp)}°
          </h1>
          <p className="text-lg text-gray-500">Celsius</p>
        </div>
      </div>

      <div className="text-center mb-2">
        <h2 className="text-xl font-bold text-gray-800">{d.name}</h2>
        <p className="text-md text-gray-600 capitalize">{d.desc}</p>
      </div>

      <div className="w-full grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-gray-300">
        <div className="flex flex-col items-center">
          <p className="text-xs text-gray-600 font-bold">WIND</p>
          <p className="text-md font-bold text-gray-800">{d.speed} km/h</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xs text-gray-600 font-bold">DIRECTION</p>
          <p className="text-md font-bold text-gray-800">
            {getDir(d.dir)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Display;