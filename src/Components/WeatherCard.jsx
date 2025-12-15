import React from 'react';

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

export default Item;