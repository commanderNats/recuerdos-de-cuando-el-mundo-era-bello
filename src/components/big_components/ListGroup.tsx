
function ListGroup() {
    const items=[ 'Maurice', 'Asier', 'Deigo', 'Lia', 'Franco, who is gay'];
    //let items=['Maurice', 'Asier', 'Deigo', 'Lia', 'Franco, who is gay'];
    //items=[];
    
   /*const getMessage= ()=>{
        return items.length===0 ?<p>No items found pendejo</p>:null;
    }
     and then in the code include for return {getMessage(caca)}    
    if(items.length==0)
        //recuerda el <> <> para envolver como fragment
        return(
            <>
                <h1>uwu</h1>
                <p>ta vacio pendejo</p>
            </>
        );*/    
    
        //en react no hay for loops para recorrer arreglos, entonces se hace con el metodo .map
    //solo puedes returnear un elemento de reaact/HTML, entonces aqui lo envolvimos todo en un fragment, representado por el <>
    return ( 
    <>
        <h1>NO SeeE AaAaA</h1>
       
        <ul className="list-group">
            {items.length===0 ?<p>No items found pendejo</p>:null}
            {items.map((item)=> (
                <li className='list-group-item active' key={item}>{item}</li>))} 
        </ul>
    </>
    //si no le especificas el class name te lo pone en viñetas
  );
    
}

export default ListGroup;