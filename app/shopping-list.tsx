"use client";

import { useState } from "react";

const CATS=["🥩 Meat & Fish","🥛 Dairy & Eggs","🥦 Fresh Veg","🍎 Fresh Fruit","🍞 Bread & Grains","🥫 Tins & Jars","🥜 Nuts, Seeds & Butters","🫙 Pantry"];
const CSTYLE=[{bg:"#fff0f0",b:"#fcc",h:"#c0392b"},{bg:"#f0f7ff",b:"#b8d4ee",h:"#1a6fad"},{bg:"#f0faf0",b:"#c4e0c4",h:"#276827"},{bg:"#fff8f0",b:"#fddbb4",h:"#b34a00"},{bg:"#fdf8ee",b:"#e8d9b0",h:"#7a5c00"},{bg:"#f5f5f5",b:"#d0d0d0",h:"#444"},{bg:"#fdf5eb",b:"#e8cfa0",h:"#7a4300"},{bg:"#f8f0ff",b:"#d8c0f0",h:"#5a2d82"}];
const SHOP=[
[// W1
["Chicken breast|450g","Chicken thighs (skin-on)|400g","Turkey mince (lean)|175g","Salmon fillet|200g"],
["Whole milk|900ml","Kefir (plain)|1.55 litres","Full-fat Greek yoghurt|600g","Eggs (large)|6","Butter|20g","Parmesan|20g","Soured cream|90g"],
["Avocado|3","Spinach|200g","Courgette|100g","Red pepper|100g","Kale|80g","Broccoli|150g","Romaine lettuce|40g","Mixed salad leaves|60g","Sweet potato|150g","Potatoes|250g","Jacket potatoes|2 large","Onion|1","Garlic|1 bulb"],
["Blueberries|240g","Strawberries|160g","Bananas|3","Grapes|240g","Kiwi|4","Apples|2","Lemon|1","Seasonal fruit (choice)|220g"],
["Sourdough loaf|1 (≥8 slices)","Wholegrain wraps|3","Wholemeal pitta|1","Naan|1","Rolled oats|270g","Brown rice (dry)|300g","Wholegrain pasta (dry)|100g","Rice cakes|6","Granola|120g"],
["Kidney beans (tinned)|2×400g tins","Black beans (tinned)|2×400g tins","Chickpeas (tinned)|1×400g tin","Chopped tomatoes|1×400g tin","Coconut milk|1×400g tin","Roasted peppers (jar)|80g","Vegetable stock|500ml","Guacamole|220g","Hummus|120g","Salsa|40g","BBQ sauce|20g"],
["Mixed nuts|195g","Peanut butter|110g","Chia seeds|45g","Ground flaxseed|15g","Medjool dates|4"],
["Olive oil|90ml","Honey|30g","Dark chocolate (85%)|25g","Cumin, chilli, spices|as needed","Fresh ginger|small piece"]
],
[// W2
["Chicken breast|300g","Chicken thighs (skin-on)|200g","Turkey mince (lean)|175g","Salmon fillet|400g","Tuna steak (fresh)|200g","Tinned tuna in spring water|160g","Lean beef mince|150g"],
["Whole milk|900ml","Kefir (plain)|1.7 litres","Full-fat Greek yoghurt|490g","Eggs (large)|6","Butter|20g","Feta|40g","Soured cream|50g"],
["Avocado|4","Spinach|260g","Kale|80g","Courgette|220g","Red pepper|180g","Broccoli|200g","Leek|120g","Asparagus|150g","Cucumber|80g","Mixed salad leaves|120g","Sweet potato|350g","Potatoes|500g","Jacket potatoes|2 large","Onion|1","Garlic|1 bulb"],
["Blueberries|240g","Strawberries|80g","Bananas|4","Grapes|80g","Kiwi|2","Apples|3","Mango|150g","Lemons|2","Seasonal fruit (choice)|100g"],
["Sourdough loaf|1 (≥8 slices)","Wholegrain wraps|3","Naan|2","Rolled oats|360g","Brown rice (dry)|270g","Wholegrain pasta (dry)|100g","Rice cakes|9","Granola|60g"],
["Chickpeas (tinned)|2×400g tins","Black beans (tinned)|2×400g tins","Kidney beans (tinned)|1×400g tin","Chopped tomatoes|1×400g tin","Coconut milk|1×400g tin","Roasted peppers (jar)|160g","Sweetcorn|80g","Vegetable stock|500ml","Guacamole|180g","Hummus|60g","Salsa|80g","Tahini|25g"],
["Mixed nuts|195g","Walnuts|55g","Almonds|35g","Mixed seeds|25g","Almond butter|85g","Peanut butter|110g","Chia seeds|30g","Ground flaxseed|15g","Medjool dates|4","Coconut flakes|15g"],
["Olive oil|120ml","Honey|20g","Dark chocolate (85%)|25g","Fresh basil|small bunch","Cumin, spices|as needed"]
],
[// W3
["Lamb mince|175g","Lamb shoulder|200g","King prawns (cooked)|300g","King prawns (raw)|200g","Chicken thighs (boneless)|200g","Salmon fillet|400g","Cod fillet|220g"],
["Whole milk|600ml","Kefir (plain)|1.55 litres","Full-fat Greek yoghurt|730g","Eggs (large)|6","Butter|55g","Feta|40g","Parmesan|45g","Soured cream|60g","Cheddar|40g"],
["Avocado|3","Spinach|380g","Rocket|30g","Pak choi|150g","Courgette|300g","Fennel bulb|200g","Asparagus|150g","Tenderstem broccoli|150g","Cucumber|60g","Mixed salad leaves|200g","Sweet potato|450g","Potatoes|250g","Parsnip|100g","Carrot|100g","Swede|100g","Onion|1","Garlic|1 bulb","Fresh ginger|15g"],
["Blueberries|240g","Raspberries|160g","Bananas|3","Pears|3","Apples|2","Mango|150g","Lemons|2","Seasonal fruit (choice)|220g"],
["Sourdough loaf|1 (≥8 slices)","Wholegrain wraps|2","Wholegrain flatbread|1","Wholegrain bread|3 slices","Wholegrain tortillas|2","Rolled oats|360g","Brown rice (dry)|260g","Rice cakes|6","Granola|90g"],
["White beans (tinned)|1×400g tin","Butterbeans (tinned)|150g","Black beans (tinned)|1×400g tin","Chopped tomatoes|1×400g tin","Coconut milk|100ml","Roasted peppers (jar)|80g","Vegetable stock|1 litre","Hummus|120g","Salsa|50g","Soy sauce (low sodium)|20ml","Sesame oil|15ml"],
["Mixed nuts|160g","Walnuts|75g","Almonds|35g","Mixed seeds|40g","Hemp seeds|40g","Peanut butter|80g","Almond butter|85g","Chia seeds|15g","Ground flaxseed|15g","Medjool dates|4"],
["Olive oil|125ml","Honey|20g","Dark chocolate (85%)|45g","Coconut flakes|15g","Cumin, coriander, turmeric|as needed","Rosemary|as needed"]
],
[// W4
["Chicken breast|325g","Chicken thighs/breast (roast)|220g","Turkey mince|175g","Lean beef strips|180g","Lamb mince|150g","King prawns (cooked)|300g","Salmon fillet|350g","Smoked salmon|80g"],
["Whole milk|900ml","Kefir (plain)|1.55 litres","Full-fat Greek yoghurt|580g","Eggs (large)|5","Butter|15g","Parmesan|60g","Cashew butter|85g"],
["Avocado|4","Spinach|240g","Rocket|30g","Kale|60g","Pak choi|200g","Tenderstem broccoli|150g","Fennel bulb|200g","Courgette|200g","Red pepper|200g","Cucumber|120g","Mixed salad leaves|60g","Sweet potato|200g","Potatoes|650g","Jacket potato|1 large","Parsnip|100g","Carrot|120g","Onion|1","Garlic|1 bulb","Fresh ginger|15g"],
["Blueberries|160g","Mixed berries|320g","Bananas|3","Pears|3","Apples|2","Mango|80g","Kiwi|2","Grapes|80g","Lemons|2","Seasonal fruit (choice)|220g"],
["Sourdough loaf|1 (≥5 slices)","Wholegrain wraps|2","Wholegrain flatbread|2","Naan|1","Rolled oats|360g","Brown rice (dry)|250g","Jasmine rice (dry)|180g","Wholegrain spaghetti (dry)|100g","Rice cakes|9","Granola|60g","Wholegrain stuffing mix|80g"],
["Tinned tuna in spring water|160g","White beans (tinned)|120g","Black beans (tinned)|1×400g tin","Chickpeas (tinned)|150g","Chopped tomatoes|1×400g tin","Coconut milk|1×400g tin","Roasted red peppers (jar)|150g","Edamame (frozen)|80g","Vegetable stock|500ml","Red Thai curry paste|30g","Guacamole|60g","Hummus|60g","Soy sauce (low sodium)|30ml","Sesame oil|30ml"],
["Mixed nuts|190g","Walnuts|75g","Almonds|25g","Brazil nuts|30g","Mixed seeds|55g","Hemp seeds|20g","Peanut butter|110g","Almond butter|30g","Chia seeds|15g","Ground flaxseed|15g","Medjool dates|4"],
["Olive oil|110ml","Honey|20g","Dark chocolate (85%)|65g","Smoked paprika|small jar","Chilli flakes|pinch","Turmeric, cumin|as needed","Fresh dill|small bunch","Rosemary, thyme|as needed"]
]];

export default function ShoppingList(){
  const [wk,setWk]=useState(0);
  const [chk,setChk]=useState({});
  const [hide,setHide]=useState(false);
  const tog=k=>setChk(p=>({...p,[k]:!p[k]}));
  const shopW=SHOP[wk];
  const total=shopW.flat().length;
  const done=Object.values(chk).filter(Boolean).length;
  return(
    <div style={{fontFamily:"'Inter',system-ui,sans-serif",background:"#fafaf8",minHeight:"100vh",paddingBottom:40,color:"#1a1a1a"}}>
      <div style={{background:"#1a2e1a",padding:"15px 14px 12px",position:"sticky",top:0,zIndex:10}}>
        <span style={{fontSize:10,letterSpacing:"0.13em",color:"#7cb87c",textTransform:"uppercase",fontWeight:700}}>Gut Health · Weight Gain</span>
        <h1 style={{margin:"2px 0 10px",fontSize:19,fontWeight:800,color:"#fff",lineHeight:1.1}}>Weekly Shopping List</h1>
        <div style={{display:"flex",gap:4}}>
          {[1,2,3,4].map(i=><button key={i} onClick={()=>{setWk(i-1);setChk({});}} style={{padding:"5px 9px",borderRadius:20,border:"none",fontSize:11,fontWeight:700,cursor:"pointer",background:wk===i-1?"#fff":"rgba(255,255,255,0.1)",color:wk===i-1?"#1a2e1a":"#c8d8c8",transition:"all 0.15s"}}>Week {i}</button>)}
        </div>
      </div>
      <div style={{padding:"8px 12px 6px",background:"#fff",borderBottom:"1px solid #e8ece8"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
          <span style={{fontSize:11,fontWeight:600,color:"#444"}}>{done} / {total} items</span>
          <div style={{display:"flex",gap:7}}>
            <button onClick={()=>setHide(h=>!h)} style={{fontSize:10,padding:"3px 9px",borderRadius:10,border:"1px solid #ccc",background:hide?"#1a2e1a":"#fff",color:hide?"#7cb87c":"#666",cursor:"pointer",fontWeight:600}}>{hide?"Show all":"Hide ticked"}</button>
            {done>0&&<button onClick={()=>setChk({})} style={{fontSize:10,padding:"3px 9px",borderRadius:10,border:"1px solid #e0a0a0",background:"#fff5f5",color:"#c0392b",cursor:"pointer",fontWeight:600}}>Clear</button>}
          </div>
        </div>
        <div style={{height:5,background:"#eee",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${total>0?(done/total)*100:0}%`,background:"#7cb87c",borderRadius:3,transition:"width 0.3s"}}/></div>
      </div>
      <div style={{padding:"8px 10px 0",display:"flex",flexDirection:"column",gap:8}}>
        {shopW.map((items,ci)=>{
          const s=CSTYLE[ci];
          const vis=hide?items.filter(i=>!chk[`${wk}|${ci}|${i}`]):items;
          if(hide&&vis.length===0)return null;
          const cd=items.filter(i=>chk[`${wk}|${ci}|${i}`]).length;
          return(
            <div key={ci} style={{background:s.bg,border:`1.5px solid ${s.b}`,borderRadius:12,overflow:"hidden"}}>
              <div style={{padding:"8px 12px 7px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${s.b}`}}>
                <span style={{fontSize:13,fontWeight:800,color:s.h}}>{CATS[ci]}</span>
                <span style={{fontSize:10,fontWeight:600,color:s.h,opacity:0.7}}>{cd}/{items.length}</span>
              </div>
              <div style={{padding:"3px 0"}}>
                {vis.map(item=>{
                  const[n,q]=item.split("|");
                  const k=`${wk}|${ci}|${item}`;
                  const d=!!chk[k];
                  return(
                    <div key={item} onClick={()=>tog(k)} style={{display:"flex",alignItems:"center",gap:9,padding:"6px 12px",cursor:"pointer",background:d?"rgba(0,0,0,0.025)":"transparent"}}>
                      <div style={{width:17,height:17,borderRadius:5,border:`2px solid ${d?s.h:s.b}`,background:d?s.h:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.15s"}}>
                        {d&&<span style={{color:"#fff",fontSize:10,lineHeight:1}}>✓</span>}
                      </div>
                      <span style={{flex:1,fontSize:13,color:d?"#bbb":"#222",textDecoration:d?"line-through":"none",fontWeight:500}}>{n}</span>
                      <span style={{fontSize:12,fontWeight:700,color:d?"#ccc":s.h,opacity:d?0.5:1}}>{q}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      {done===total&&total>0&&<div style={{margin:"13px 10px 0",background:"#1a2e1a",borderRadius:12,padding:"14px",textAlign:"center"}}><div style={{fontSize:20}}>🛒</div><div style={{fontSize:13,fontWeight:800,color:"#7cb87c",marginTop:3}}>All done!</div><div style={{fontSize:11,color:"#8aab8a",marginTop:1}}>You&apos;re set for Week {wk+1}.</div></div>}
    </div>
  );
}
