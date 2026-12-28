var t=e=>e*e*e*(10+e*(6*e-15));function a(e,r,n,o=t){if(!(n>r))throw new RangeError("Empty move");return o(Math.min(1,Math.max(0,(e-r)/(n-r))))}export{a};
