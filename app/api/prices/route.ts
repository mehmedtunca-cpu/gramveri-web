import { NextResponse } from "next/server";

type PriceItem = {
  key: string;
  title: string;
  value: number;
  currency: string;
  changePct?: number;
  buy?: number;
  sell?: number;
  updatedAt: string;
  source: string;
  note?: string;
};

type Payload = {
  updatedAt: string;
  groups: {
    id: "harem" | "fx" | "indices" | "crypto";
    title: string;
    note?: string;
    items: PriceItem[];
  }[];
};

function nowIso() {
  return new Date().toISOString();
}

export async function GET() {
  const updatedAt = nowIso();

  const payload: Payload = {
    updatedAt,
    groups: [
      {
        id: "harem",
        title: "Altın & Gümüş (Mock)",
        items: [
          { key: "XAUUSD", title: "Ons Altın", value: 2054.23, currency: "USD", changePct: 0.42, updatedAt, source: "Mock" },
          { key: "XAGUSD", title: "Ons Gümüş", value: 23.87, currency: "USD", changePct: -0.15, updatedAt, source: "Mock" },

          { key: "GA", title: "Gram Altın", value: 2055.0, currency: "TRY", changePct: 0.38, buy: 2048.0, sell: 2055.0, updatedAt, source: "Mock" },
          { key: "CEYREK", title: "Çeyrek Altın", value: 3450.0, currency: "TRY", changePct: 0.31, buy: 3400.0, sell: 3450.0, updatedAt, source: "Mock" },
          { key: "YARIM", title: "Yarım Altın", value: 6900.0, currency: "TRY", changePct: 0.31, buy: 6800.0, sell: 6900.0, updatedAt, source: "Mock" },
          { key: "TAM", title: "Tam Altın", value: 13800.0, currency: "TRY", changePct: 0.31, buy: 13650.0, sell: 13800.0, updatedAt, source: "Mock" },
          { key: "CUMHURIYET", title: "Cumhuriyet Altını", value: 14120.0, currency: "TRY", changePct: 0.29, buy: 13980.0, sell: 14120.0, updatedAt, source: "Mock" },
          { key: "ATA", title: "Ata Lira", value: 14550.0, currency: "TRY", changePct: 0.27, buy: 14400.0, sell: 14550.0, updatedAt, source: "Mock" },

          { key: "BILEZIK22", title: "22 Ayar Bilezik", value: 1920.0, currency: "TRY", changePct: 0.22, buy: 1900.0, sell: 1920.0, updatedAt, source: "Mock" },
        ],
      },
      {
        id: "fx",
        title: "Döviz (Mock)",
        items: [
          { key: "USDTRY", title: "USD/TRY", value: 34.12, currency: "TRY", changePct: 0.08, updatedAt, source: "Mock" },
          { key: "EURTRY", title: "EUR/TRY", value: 37.05, currency: "TRY", changePct: -0.03, updatedAt, source: "Mock" },
          { key: "GBPTRY", title: "GBP/TRY", value: 43.25, currency: "TRY", changePct: 0.05, updatedAt, source: "Mock" },
        ],
      },
      {
        id: "indices",
        title: "Dünya Endeksleri (Mock)",
        note: "Ücretsiz kaynaklarda veriler gecikmeli olabilir.",
        items: [
          { key: "XU100", title: "BIST 100", value: 9850.2, currency: "TRY", changePct: 0.18, updatedAt, source: "Mock", note: "Gecikmeli olabilir" },
          { key: "SPX", title: "S&P 500", value: 4921.5, currency: "USD", changePct: 0.21, updatedAt, source: "Mock", note: "Gecikmeli" },
          { key: "IXIC", title: "NASDAQ", value: 15602.3, currency: "USD", changePct: 0.34, updatedAt, source: "Mock", note: "Gecikmeli" },
          { key: "DJI", title: "Dow Jones", value: 38420.7, currency: "USD", changePct: -0.09, updatedAt, source: "Mock", note: "Gecikmeli" },
          { key: "DAX", title: "DAX", value: 16980.2, currency: "EUR", changePct: -0.11, updatedAt, source: "Mock", note: "Gecikmeli" },
        ],
      },
      {
        id: "crypto",
        title: "Kripto (Mock)",
        items: [
          { key: "BTC", title: "BTC", value: 42850.0, currency: "USD", changePct: 1.12, updatedAt, source: "Mock" },
        ],
      },
    ],
  };

  return NextResponse.json(payload, {
    headers: { "Cache-Control": "no-store" },
  });
}
