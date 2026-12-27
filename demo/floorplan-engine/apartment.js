/* One apartment of the Schependomlaan design model by ROOT bv, © original
   owners, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
   Door positions, directions and the room on each side come from
   ifc-evidence.json, widths from ifc-snapshot.js. Room names are translated.
   The outlines of the rooms are not part of this extract, so `at` is only a
   point on the recorded side of every door of that room. Millimetres, y up. */
const apartment={
  rooms:{
    '3.00':{name:['현관','Entrance','玄関'],at:[3672.5,13700]},
    '3.01':{name:['계량기함','Meter cupboard','メーター室'],at:[7100,14502.5]},
    '3.03':{name:['거실','Living room','リビング'],at:[3672.5,16348.5]},
    '3.05':{name:['복도','Hall','廊下'],at:[11104.5,16348.5]},
    '3.09':{name:['다용도실','Utility room','家事室'],at:[7767.5,18450]},
    '3.02':{name:['화장실','Toilet','トイレ'],at:[8950,17483.5]},
    '3.08':{name:['욕실','Bathroom','浴室'],at:[11104.5,20300]},
    '3.06':{name:['침실 1','Bedroom 1','寝室1'],at:[13250,18608.5]}
  },
  // Numbered from the entrance inwards. `from` is one door post, `along` the
  // direction to the other one.
  doors:[
    {id:'294002',from:[3207.5,14935],along:[1,0]},
    {id:'249851',from:[5056,14162.5],along:[0,1]},
    {id:'249633',from:[7014.6,16813.5],along:[0,-1]},
    {id:'261759',from:[8232.5,16906],along:[-1,0]},
    {id:'258415',from:[10547,17948.5],along:[0,-1]},
    {id:'247606',from:[11569.5,19181],along:[-1,0]},
    {id:'244066',from:[11677,19073.5],along:[0,-1]}
  ],
  // What the whole model records about its doors (ifc-augmented.json).
  recorded:{spaces:100,doors:205,both:21,inferred:50,open:134}
}
if(typeof module!=='undefined') module.exports=apartment
