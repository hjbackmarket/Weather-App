import React, { useState, useEffect } from 'react';

// --- SUB-COMPONENTS (Beginners often put these in the same file) ---

function Display(props) {
  var d = props.info;
  var load = props.load;

  // manual logic for wind
  function getDir(deg) {
      if (deg == undefined) return "-";
      var val = Math.round(deg / 45) % 8;
      var arr = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
      return arr[val];
  }

  // giant if else for icon
  function getIcon(c) {
      if (c <= 1) return '☀️';
      if (c <= 3) return '☁️';
      if (c <= 48) return '🌫️';
      if (c <= 67) return '🌧️';
      if (c <= 77) return '❄️';
      if (c >= 95) return '⛈️';
      return '🌤️';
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

function Search(props) {
  // destructing props manually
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

function Item(props) {
  var d = props.d;
  var t = props.t;
  var img = props.img;
  var desk = props.desk;
  
  // default img
  var back = "https://images.unsplash.com/photo-1590055531615-f16d36ffe8ec?w=600&q=80";

  // messy styling logic
  var styleObj = {};
  
  if (desk == true) {
      styleObj = {
        transform: "rotate(" + props.r + "deg) translateY(" + props.y + "px) translateX(" + props.x + "px)",
        transformOrigin: 'bottom center',
        position: 'absolute',
        top: 0
      };
  } else {
      styleObj = {
        position: 'relative',
        flexShrink: 0
      };
  }

  return (
    <div
      className={
        desk ? 
        'bg-white border-4 border-gray-300 rounded-lg p-2 flex flex-col items-center shadow-md transition-all w-48 h-64 hover:z-50 hover:scale-105' : 
        'bg-white border-4 border-gray-300 rounded-lg p-2 flex flex-col items-center shadow-md transition-all w-36 h-52'
      }
      style={styleObj}
    >
      <div className="w-full h-3/5 overflow-hidden border border-gray-200 bg-gray-100 mb-2">
        <img 
          src={img} 
          onError={(e) => { e.target.src = back; }}
          className="w-full h-full object-cover" 
        />
      </div>
      
      <div className="flex flex-col items-center">
        <p className="text-lg font-bold text-black uppercase">{d}</p>
        <p className="text-xl font-bold text-blue-600">{t}°C</p>
      </div>
    </div>
  );
}

// --- MAIN APP COMPONENT ---

function App() {
  // states
  const [c, setC] = useState(""); // city
  const [data, setData] = useState(null); // weather data
  const [list, setList] = useState([]); // cards
  const [load, setLoad] = useState(false);
  const [err, setErr] = useState(null);
  const [init, setInit] = useState(false);

  // hardcoded images array
  var imgs = [
    'https://images.unsplash.com/photo-1561553873-e8491a564fd0?w=600&q=80',
    'https://images.unsplash.com/photo-1590055531615-f16d36ffe8ec?w=600&q=80',
    'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=600&q=80',
    'https://images.unsplash.com/photo-1496450681664-3df85efbd29f?w=600&q=80',
    'https://images.unsplash.com/photo-1611928482623-774febde3424?w=600&q=80',
    'https://images.unsplash.com/photo-1485230905346-71acb9518d9c?w=600&q=80',
    'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=600&q=80',
    'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=600&q=80',
    'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=600&q=80'
  ];

  // helper to get random img
  function getImg() {
      var idx = Math.floor(Math.random() * imgs.length);
      return imgs[idx];
  }

  // hardcoded positions for the arc effect
  var pos = [
    { r: -40, y: 80, x: -400 },
    { r: -25, y: 20, x: -250 },
    { r: -10, y: -20, x: -120 },
    { r: 0, y: -40, x: 0 },
    { r: 10, y: -20, x: 120 },
    { r: 25, y: 20, x: 250 },
    { r: 40, y: 80, x: 400 }
  ];

  // big function to fetch everything
  async function getData(lat, lon, n, country) {
      try {
          var name = n;
          var cou = country;

          // if no name, find it
          if (name == null) {
             var u1 = "https://geocoding-api.open-meteo.com/v1/search?latitude="+lat+"&longitude="+lon+"&count=1&language=en&format=json";
             var r1 = await fetch(u1);
             var d1 = await r1.json();
             if (d1.results && d1.results.length > 0) {
                 name = d1.results[0].name;
                 cou = d1.results[0].country;
             } else {
                 name = "Unknown";
             }
          }

          var u2 = "https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto";
          var r2 = await fetch(u2);
          var final = await r2.json();

          // setting the main data object manually
          var obj = {
              name: name,
              country: cou,
              temp: final.current_weather.temperature,
              code: final.current_weather.weathercode,
              speed: final.current_weather.windspeed,
              dir: final.current_weather.winddirection,
              desc: "Unknown" // fixed later
          };
          
          // logic for description
          var cd = final.current_weather.weathercode;
          if (cd <= 1) obj.desc = "Clear";
          else if (cd <= 3) obj.desc = "Cloudy";
          else if (cd <= 67) obj.desc = "Rainy";
          else if (cd <= 77) obj.desc = "Snowy";
          else if (cd >= 95) obj.desc = "Stormy";

          setData(obj);

          // processing the cards
          var daily = final.daily;
          var tempCards = [];
          
          for(var i=0; i<7; i++) {
              // get day name
              var date = new Date(daily.time[i]);
              var options = { weekday: 'short' };
              var dayName = new Intl.DateTimeFormat('en-US', options).format(date);

              // push to array
              tempCards.push({
                  day: dayName,
                  val: Math.round(daily.temperature_2m_max[i]),
                  pic: getImg(),
                  rot: pos[i].r,
                  top: pos[i].y,
                  left: pos[i].x
              });
          }
          setList(tempCards);

      } catch(e) {
          console.log(e);
      }
  }

  async function doSearch() {
      if (c == "") {
          setErr("Please type city");
          return;
      }
      setErr(null);
      setLoad(true);

      try {
          var link = "https://geocoding-api.open-meteo.com/v1/search?name="+c+"&count=1&language=en&format=json";
          var res = await fetch(link);
          var json = await res.json();

          if (json.results) {
             var r = json.results[0];
             await getData(r.latitude, r.longitude, r.name, r.country);
          } else {
              setErr("Not found");
          }
      } catch(e) {
          setErr("Error");
      }
      setLoad(false);
  }

  // load default London
  useEffect(() => {
     if (init == false) {
         setLoad(true);
         getData(51.5085, -0.1257, "Phnom Penh", "Cambodia").then(() => {
             setLoad(false);
             setInit(true);
         });
     }
  }, [init]);

  // if list is empty use defaults
  var showList = list;
  if (list.length == 0) {
      // mapping manual
      showList = pos.map((p, i) => {
          return {
              rot: p.r, top: p.y, left: p.x,
              day: "Day", val: 20, pic: getImg()
          };
      });
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-sans">
      
      {/* bg */}
      <div className="absolute inset-0 z-0">
        <img src="/background.gif" className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 h-full w-full flex flex-col justify-between">
        
        <Search 
           change={setC}
           click={doSearch}
           info={data}
           loading={load}
           msg={err}
        />
        
        {/* DESKTOP */}
        <div className="hidden md:flex absolute top-[55%] left-0 w-full justify-center items-center pointer-events-none">
          <div className="relative w-full flex justify-center items-center">
            {showList.map((item, idx) => (
              <Item 
                key={idx}
                d={item.day}
                t={item.val}
                img={item.pic}
                r={item.rot}
                y={item.top}
                x={item.left}
                desk={true}
              />
            ))}
          </div>
        </div>

        {/* MOBILE */}
        <div className="md:hidden flex w-full overflow-x-auto gap-4 px-4 pb-8 items-end h-[300px]">
           {showList.map((item, idx) => (
              <Item 
                key={idx}
                d={item.day}
                t={item.val}
                img={item.pic}
                desk={false}
              />
            ))}
        </div>

      </div>
    </div>
  );
}

export default App;