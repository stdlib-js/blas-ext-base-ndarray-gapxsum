"use strict";var u=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var t=u(function(o,i){
var s=require('@stdlib/ndarray-base-numel-dimension/dist'),n=require('@stdlib/ndarray-base-stride/dist'),v=require('@stdlib/ndarray-base-offset/dist'),q=require('@stdlib/ndarray-base-data-buffer/dist'),d=require('@stdlib/ndarray-base-ndarraylike2scalar/dist'),c=require('@stdlib/blas-ext-base-gapxsum/dist').ndarray;function g(a){var r,e;return e=a[0],r=d(a[1]),c(s(e,0),r,q(e),n(e,0),v(e))}i.exports=g
});var l=t();module.exports=l;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
