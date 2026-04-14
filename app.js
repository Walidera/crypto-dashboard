console.log("🚀 WebSocket mode ON");

// CREATE LIVE CHART WITH BINANCE STREAM
function createLiveChart(containerId, symbol) {

    const container = document.getElementById(containerId);

    const chart = LightweightCharts.createChart(container, {
        width: container.clientWidth,
        height: 250,
        layout: {
            background: { color: "#0d1117" },
            textColor: "#ccc"
        },
        grid: {
            vertLines: { color: "#1f2937" },
            horzLines: { color: "#1f2937" }
        }
    });

    const candleSeries = chart.addCandlestickSeries();

    // BINANCE KLINE STREAM (1 minute candles)
    const socket = new WebSocket(
        `wss://stream.binance.com:9443/ws/${symbol}@kline_1m`
    );

    socket.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        const k = msg.k;

        const candle = {
            time: k.t / 1000,
            open: parseFloat(k.o),
            high: parseFloat(k.h),
            low: parseFloat(k.l),
            close: parseFloat(k.c)
        };

        candleSeries.update(candle);
    };

    socket.onopen = () => console.log(symbol + " connected ✅");
    socket.onerror = (err) => console.log("Socket error:", err);
}


// INIT ALL CHARTS
window.onload = function () {

    createLiveChart("btc-chart", "btcusdt");
    createLiveChart("eth-chart", "ethusdt");
    createLiveChart("sol-chart", "solusdt");

};