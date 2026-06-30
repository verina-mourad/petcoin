import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { CoinContext } from '../../context/CoinContext'
import { Link } from 'react-router-dom';
const Home = () => {
    const { currency, allCoin } = useContext(CoinContext);
    const [displayCoin, setDisplayCoin] = useState([]);
    const [input, setinput] = useState('')
    const inputHandler=(event)=>{
        setinput(event.target.value)
        if(event.target.value==='')
        {setDisplayCoin(allCoin)}
  }
  const searchHandler=async(event)=>{
    event.preventDefault();
    const coins=await allCoin.filter((item)=>{
      return item.name.toLowerCase().includes(input.toLowerCase()) 
    })
    setDisplayCoin(coins)
  }

useEffect(() => {
  if(Array.isArray(allCoin)) setDisplayCoin(allCoin)&& displayCoin.length > 0
}, [allCoin]);
    return (
    <div className='home'>
        <div className="hero">
            <h1>Largest <br /> Crypto Marketplace</h1>
            <p>welcome to the world's largest cryptocurrency marketplace.
             sign up to explore more about cryptos</p>
             <form onSubmit={searchHandler}>
                
                <input list='coinlist' onChange={inputHandler} value={input} type="text" placeholder='search crypto..' required />
                <datalist id='coinlist'>
                    {allCoin.map((item,index)=>(<option key={index} value={item.name}/>
                    ))}
                </datalist>

                <button type='submit'>search</button>
             </form>
        </div>
        <div className="crypto-table">
            <div className="table-layout">
                <p>#</p>
                <p>coins</p>
                <p>price</p>
                <p style={{textAlign:'center'}}>24H change</p>
                <p className='Market-cap'>Market cop</p>
            </div>
            { Array.isArray(displayCoin) &&displayCoin.slice(0,10).map((item,index)=>( 
                <Link to={`/coin/${item.id}`} className='table-layout' key={index}>
                    <p>{item.market_cap_rank}</p>
                <div>
                    <img src={item.image} alt="" />
                    <p>{item.name +'-' +item.symbol}</p>
                </div>
                <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
                <p className={item.price_change_percentage_24h>0?'green':'red'}
                >{Math.floor(item.price_change_percentage_24h*100)/100}</p>
                <p className='Market-cap'>{currency.symbol} {item.market_cap.toLocaleString()}</p>
                </Link>
            ))}
        </div>
    </div>
  )
}

export default Home