"use client"
import { useEffect, useState } from "react"
import Navbar from "./components/navbar"

function Page() {
  const [coins, setCoins] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    async function fetchCoins() {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=1&sparkline=false"
        )
        const data = await res.json()
        setCoins(data)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching coins:", err)
      }
    }
    fetchCoins()
  }, [])

  function handleCoinClick(coin) {
    const tradingViewUrl = `https://www.tradingview.com/chart/?symbol=${coin.symbol.toUpperCase()}USD`
    window.open(tradingViewUrl, "_blank")
  }

  const filteredCoins = coins.filter((coin) => {
    const name = coin.name.toLowerCase()
    const symbol = coin.symbol.toLowerCase()
    const search = searchTerm.toLowerCase()
    return name.includes(search) || symbol.includes(search)
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      <Navbar />

      <div className="text-center mb-8 mt-6">
        <h1 className="text-3xl font-bold text-zinc-200">Crypto Dashboard 💰</h1>
        <p className="text-zinc-400 text-sm mt-1">Click any coin to view chart</p>
      </div>

      {/* Search Bar */}
      <div className="px-6 mb-6">
        <input
          type="text"
          placeholder="Search coins by name or symbol..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md mx-auto block px-4 py-3 rounded-lg bg-zinc-900/60 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50"
        />
      </div>

      {loading ? (
        <p className="text-center text-zinc-400">Loading coins...</p>
      ) : filteredCoins.length === 0 ? (
        <p className="text-center text-zinc-400 px-6">
          No coins found matching "{searchTerm}"
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-6 pb-10">
          {filteredCoins.map((coin) => (
            <div
              key={coin.id}
              onClick={() => handleCoinClick(coin)}
              className="bg-zinc-900/60 backdrop-blur-md p-5 rounded-2xl cursor-pointer 
                         hover:bg-zinc-800/80 hover:scale-105 transition-all duration-300 shadow-md"
            >
              <div className="flex items-center gap-3">
                <img
                  src={coin.image}
                  alt={coin.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h3 className="text-lg font-semibold">{coin.name}</h3>
                  <p className="text-sm text-zinc-400">{coin.symbol.toUpperCase()}</p>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-sm text-zinc-400">Price</p>
                <p className="text-xl font-semibold">${coin.current_price.toLocaleString()}</p>
              </div>

              <div className="mt-2 flex justify-between items-center">
                <p className="text-sm text-zinc-400">Market Cap</p>
                <p className="text-sm">${coin.market_cap.toLocaleString()}</p>
              </div>

              <div
                className={`mt-2 text-sm font-semibold ${
                  coin.price_change_percentage_24h >= 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {coin.price_change_percentage_24h?.toFixed(2)}%
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default Page
