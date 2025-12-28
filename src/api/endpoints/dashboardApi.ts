import axios from "axios";

const ALPHA_VANTAGE_API = "https://www.alphavantage.co/query";

export interface TimeSeriesData {
  "1. open": string;
  "2. high": string;
  "3. low": string;
  "4. close": string;
  "5. volume": string;
}

export interface StockResponse {
  "Meta Data": {
    "1. Information": string;
    "2. Symbol": string;
    "3. Last Refreshed": string;
  };
  "Time Series (Daily)": Record<string, TimeSeriesData>;
}

export const dashboardApi = {
  getTimeSeries: async (symbol = "IBM") => {
    const { data } = await axios.get<StockResponse>(ALPHA_VANTAGE_API, {
      params: {
        function: "TIME_SERIES_DAILY",
        symbol,
        apikey: "demo",
      },
    });
    return data;
  },
};
