// import React from "react";

// export default function Item() {
//   const [Things, newThing] = React.useState(["things 1", "things 2"]);

//   const Allthings = Things.map((things) => <p key={things}>{things}</p>);

//   function addItem() {
//     newThing(prevThingsArray => {
//       return [...prevThingsArray, `things ${prevThingsArray.length + 1}`];
//     });
//   }

//   return (
//     <div className="first-div">
//       <button onClick={addItem} className="button-name">Add item</button>
//       {Allthings}
//     </div>
//   );
// }


import React from "react"
export default function Item () {


    
    const [Things, newThing ]  = React.useState(["things 1", "things 2"]) 
    const Allthings = Things.map(things => <p key={things}>{things}</p> )
    
    
    function addItem () {
        newThing(prevThingsArray => {
            return [...prevThingsArray, `things ${prevThingsArray.length + 1}`]
        })

        // these are for console.log
        // const newThingText = `Thing ${Things.length + 1}`
        // Things.push(newThingText)
        // console.log(Things)
    }

    

    return (
        <div className="first-div">
            <button onClick={addItem} className="button-name" > Add item</button>
            {Allthings}
            {/* <p className="diff">things 1</p>
            <p className="diff">things 2</p> */}
        </div>
    )
}