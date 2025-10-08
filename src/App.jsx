import React, { useState } from "react";
import "./App.css";

// Tasas de cambio actualizadas
const rates = {
  ARS: { USD: 0.0011, BRL: 0.0056, BOB: 0.0077, ARS: 1 },
  USD: { ARS: 890, BRL: 5.16, BOB: 7.01, USD: 1 },
  BRL: { ARS: 172, USD: 0.194, BOB: 1.36, BRL: 1 },
  BOB: { ARS: 129, USD: 0.143, BRL: 0.74, BOB: 1 },
};

const currencyNames = {
  ARS: "🇦🇷 Peso Argentino (ARS)",
  USD: "🇺🇸 Dólar Estadounidense (USD)",
  BRL: "🇧🇷 Real Brasileño (BRL)",
  BOB: "🇧🇴 Peso Boliviano (BOB)",
};

const currencySymbols = {
  ARS: "$",
  USD: "$",
  BRL: "R$",
  BOB: "Bs",
};

export default function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("ARS");
  const [to, setTo] = useState("USD");
  const [result, setResult] = useState(null);

  function handleConvert(e) {
    e.preventDefault();
    if (!amount || isNaN(amount))
      return setResult("⚠️ Por favor ingresa un monto válido");
    const converted = (parseFloat(amount) * rates[from][to]).toFixed(2);
    const formattedAmount = parseFloat(amount).toLocaleString();
    const formattedConverted = parseFloat(converted).toLocaleString();
    setResult({
      original: `${currencySymbols[from]}${formattedAmount}`,
      converted: `${currencySymbols[to]}${formattedConverted}`,
      fromCurrency: from,
      toCurrency: to,
      rate: rates[from][to],
    });
  }

  function swapCurrencies() {
    setFrom(to);
    setTo(from);
    setResult(null);
  }

  return (
    <div className="app-container">
      <div className="currency-converter">
        <header className="converter-header">
          <h1>💱 Conversor de Monedas</h1>
          <p>Convierte entre las principales monedas de América</p>
        </header>

        <form onSubmit={handleConvert} className="converter-form">
          <div className="amount-section">
            <label htmlFor="amount">Monto a convertir</label>
            <input
              id="amount"
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              placeholder="Ingresa el monto..."
              className="amount-input"
            />
          </div>

          <div className="currency-section">
            <div className="currency-row">
              <div className="currency-select">
                <label htmlFor="from-currency">De</label>
                <select
                  id="from-currency"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                >
                  {Object.keys(currencyNames).map((c) => (
                    <option key={c} value={c}>
                      {currencyNames[c]}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={swapCurrencies}
                className="swap-button"
                title="Intercambiar monedas"
              >
                🔄
              </button>

              <div className="currency-select">
                <label htmlFor="to-currency">A</label>
                <select
                  id="to-currency"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                >
                  {Object.keys(currencyNames).map((c) => (
                    <option key={c} value={c}>
                      {currencyNames[c]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button type="submit" className="convert-button">
            🔄 Convertir Moneda
          </button>
        </form>

        {result && (
          <div className="result-section">
            {typeof result === "string" ? (
              <div className="error-message">{result}</div>
            ) : (
              <div className="conversion-result">
                <div className="result-header">
                  💰 Resultado de la conversión
                </div>
                <div className="result-display">
                  <div className="from-amount">{result.original}</div>
                  <div className="equals">=</div>
                  <div className="to-amount">{result.converted}</div>
                </div>
                <div className="result-details">
                  <small>
                    1 {result.fromCurrency} = {result.rate.toFixed(4)}{" "}
                    {result.toCurrency}
                  </small>
                </div>
              </div>
            )}
          </div>
        )}

        <footer className="converter-footer">
          <p>
            🚀 Desarrollado por <strong>feromeragg-stack</strong>
          </p>
          <small>* Las tasas de cambio son referenciales y pueden variar</small>
        </footer>
      </div>
    </div>
  );
}
