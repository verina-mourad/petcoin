import { createContext, useEffect, useState } from "react";

export const CoinContext = createContext();

const CoinContextProvider = (props) => {
  const [allCoin, setallCoin] = useState([]);
  const [currency, setcurrency] = useState({
      name: 'usd',
      symbol: '$'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const vsCurrency = currency.name; // مهم جداً
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${vsCurrency}`);
        if (!res.ok) {
          console.error("API error:", res.status, await res.text());
          return;
        }
        const data = await res.json();
        setallCoin(data); // استخدمي الاسم الصحيح
      } catch(err) {
        console.error("Fetch failed", err);
      }
    }

    fetchData();
  }, [currency]);

  const contextValue = {
    allCoin,
    currency,
    setcurrency
  }

  return (
    <CoinContext.Provider value={contextValue}>
      {props.children}
    </CoinContext.Provider>
  )
}

export default CoinContextProvider; 