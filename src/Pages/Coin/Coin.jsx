import React, { useContext, useEffect, useState } from 'react';
import './Coin.css';
import { useParams } from 'react-router-dom';
import LineCharts from '../../components/LineCharts/LineCharts';
import { CoinContext } from '../../context/CoinContext';

const Coin = () => {
  const { id } = useParams();
  const { currency } = useContext(CoinContext);

  const [coinData, setCoinData] = useState(null);
  const [historicalData, setHistoricalData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch coin data
  const fetchCoinData = async () => {
    try {
      const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`);
      const data = await res.json();
      setCoinData(data);
    } catch (err) {
      console.error('Error fetching coin data:', err);
    }
  };

  // Fetch historical data for chart
  const fetchHistoricalData = async () => {
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=${currency.name}&days=10&interval=daily`
      );
      const data = await res.json();
      setHistoricalData(data);
    } catch (err) {
      console.error('Error fetching historical data:', err);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchCoinData();
    fetchHistoricalData();
    setLoading(false);
  }, [currency, id]);

  if (loading || !coinData) {
    return (
      <div className='spinner'>
        <div className='spin'></div>
      </div>
    );
  }

  return (
    <div className='coin'>
      <div className='coin-name'>
        <img src={coinData?.image?.large} alt={coinData?.name} />
        <p>
          <b>
            {coinData?.name} ({coinData?.symbol?.toUpperCase()})
          </b>
        </p>
      </div>

      <div className='coin-charts'>
        <LineCharts historicalData={historicalData} />
      <div className='coin-info'>
        <ul>
          <li>Crypto Market Rank</li>
          <li>{coinData?.market_cap_rank}</li>
        </ul>
        <ul>
          <li>Current Price</li>
          <li>
            {currency.symbol}{' '}
            {coinData?.market_data?.current_price?.[currency.name]?.toLocaleString()}
          </li>
        </ul>
        <ul>
          <li>Market Cap</li>
          <li>
            {currency.symbol}{' '}
            {coinData?.market_data?.market_cap?.[currency.name]?.toLocaleString()}
          </li>
        </ul>
        <ul>
          <li>24h High</li>
          <li>
            {currency.symbol}{' '}
            {coinData?.market_data?.high_24h?.[currency.name]?.toLocaleString()}
          </li>
        </ul>
        <ul>
          <li>24h Low</li>
          <li>
            {currency.symbol}{' '}
            {coinData?.market_data?.low_24h?.[currency.name]?.toLocaleString()}
          </li>
        </ul>
      </div>
      </div>

    </div>
  );
};

export default Coin;
